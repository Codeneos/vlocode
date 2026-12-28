import { ParserRuleContext } from "antlr4ng";
import {
    BlockContext, CatchClauseContext, DeleteStatementContext, DotExpressionContext, DotMethodCallContext, EnhancedForControlContext, ExpressionContext,
    ForStatementContext, InsertStatementContext, LocalVariableDeclarationContext, MergeStatementContext, MethodCallContext, PrimaryExpressionContext,
    QueryContext, SoqlLiteralContext, SoqlPrimaryContext, UndeleteStatementContext, UpdateStatementContext, UpsertStatementContext, WhenControlContext
} from "../grammar";
import { ExpressionTypeResolver } from "../expressionTypeResolver";
import { VariableScope } from "../scopes";
import { getSourceText } from "../sourceText";
import { ApexBlock, ApexDmlOperationType, ApexQuery, ApexSourceRange, ApexTypeRef } from "../types";
import { SoqlQueryVisitor } from "./soqlQueryVisitor";
import { ApexSyntaxTreeVisitor } from "./syntaxTreeVisitor";
import { TypeRefVisitor } from "./typeRefVisitor";

/**
 * Collects the method calls, SOQL queries and DML operations in a code body, including those in nested blocks.
 * Keeps track of the variables in scope to determine the types on which these operate.
 */
export class BodyUsageVisitor extends ApexSyntaxTreeVisitor<Required<Pick<ApexBlock, 'calls' | 'queries' | 'dmlOperations'>>> {

    private static readonly databaseDmlMethod = /^(insert|update|upsert|delete|undelete|merge)(async|immediate)?$/i;

    /**
     * @param body Body to which the usages are added
     * @param scope Scope with the variables that are declared outside of the body, such as parameters
     */
    constructor(body: ApexBlock, private scope: VariableScope) {
        super(Object.assign(body, { calls: [], queries: [], dmlOperations: [] }));
    }

    public visitBlock(ctx: BlockContext) {
        return this.visitInChildScope(() => this.visitChildren(ctx));
    }

    public visitForStatement(ctx: ForStatementContext) {
        return this.visitInChildScope(() => this.visitChildren(ctx));
    }

    public visitCatchClause(ctx: CatchClauseContext) {
        return this.visitInChildScope(() => {
            this.declare(ctx.id()?.getText(), ApexTypeRef.fromQualifiedName(ctx.qualifiedName()?.getText() ?? ''));
            ctx.block()?.accept(this);
        });
    }

    public visitWhenControl(ctx: WhenControlContext) {
        return this.visitInChildScope(() => {
            // Only `when Account acc` has two identifiers
            const [ type, name ] = ctx.whenValue()?.id() ?? [];
            this.declare(name?.getText(), ApexTypeRef.fromString(type?.getText() ?? ''));
            ctx.block()?.accept(this);
        });
    }

    private visitInChildScope(visit: () => void) {
        const parentScope = this.scope;
        this.scope = parentScope.createChild();
        visit();
        this.scope = parentScope;
        return this.state;
    }

    public visitEnhancedForControl(ctx: EnhancedForControlContext) {
        ctx.expression()?.accept(this);
        this.declare(ctx.id()?.getText(), ctx.typeRef()?.accept(new TypeRefVisitor()));
        return this.state;
    }

    public visitLocalVariableDeclaration(ctx: LocalVariableDeclarationContext) {
        const type = ctx.typeRef()?.accept(new TypeRefVisitor());
        for (const variable of ctx.variableDeclarators()?.variableDeclarator() ?? []) {
            variable.expression()?.accept(this);
            this.declare(variable.id()?.getText(), type);
        }
        return this.state;
    }

    private declare(name: string | undefined, type: ApexTypeRef | null) {
        if (name && type) {
            this.scope.declare(name, type);
        }
    }

    public visitDotExpression(ctx: DotExpressionContext) {
        const receiver = ctx.expression();
        const call = ctx.dotMethodCall();
        receiver?.accept(this);
        if (call) {
            this.addDotMethodCall(receiver, call);
            call.accept(this);
        }
        return this.state;
    }

    private addDotMethodCall(receiver: ExpressionContext, ctx: DotMethodCallContext) {
        const name = ctx.anyId()?.getText();
        if (!name) {
            return;
        }
        const callArguments = ctx.expressionList()?.expression() ?? [];

        this.state.calls.push({
            name,
            receiver: getSourceText(receiver),
            receiverType: this.getType(receiver),
            argumentCount: callArguments.length,
            sourceRange: ApexSourceRange.fromToken(ctx)
        });

        const dmlMethod = BodyUsageVisitor.databaseDmlMethod.exec(name);
        if (dmlMethod && this.isDatabaseClass(receiver)) {
            this.addDmlOperation(dmlMethod[1].toLowerCase() as ApexDmlOperationType, ctx, callArguments[0]);
        }
    }

    private isDatabaseClass(receiver: ExpressionContext) {
        // Unlike the source text this has no white space and comments
        const name = receiver.getText();
        const variable = this.scope.findVariable(name.split('.')[0]);
        return /^(system\.)?database$/i.test(name) && (!variable || variable === 'uncertain');
    }

    public visitMethodCall(ctx: MethodCallContext) {
        const name = (ctx.id() ?? ctx.THIS() ?? ctx.SUPER())?.getText();
        if (name) {
            this.state.calls.push({
                name,
                receiverType: this.getMethodCallType(ctx, name),
                argumentCount: ctx.expressionList()?.expression().length ?? 0,
                sourceRange: ApexSourceRange.fromToken(ctx)
            });
        }
        return this.visitChildren(ctx);
    }

    private getMethodCallType(ctx: MethodCallContext, name: string) {
        const classScope = this.scope.classScope;
        if (ctx.THIS()) {
            return classScope?.type;
        }
        return ctx.SUPER() ? classScope?.superType : classScope?.getMethodOwner(name);
    }

    public visitSoqlLiteral(ctx: SoqlLiteralContext) {
        const query = ctx.query();
        if (query) {
            this.state.queries.push({ ...this.parseQuery(query), sourceRange: ApexSourceRange.fromToken(ctx) });
        }
        // Bound expressions can contain method calls and other queries
        return this.visitChildren(ctx);
    }

    private parseQuery(ctx: QueryContext): ApexQuery {
        return new SoqlQueryVisitor().visitChildren(ctx);
    }

    public visitInsertStatement(ctx: InsertStatementContext) {
        return this.visitDmlStatement('insert', ctx, ctx.expression());
    }

    public visitUpdateStatement(ctx: UpdateStatementContext) {
        return this.visitDmlStatement('update', ctx, ctx.expression());
    }

    public visitUpsertStatement(ctx: UpsertStatementContext) {
        return this.visitDmlStatement('upsert', ctx, ctx.expression());
    }

    public visitDeleteStatement(ctx: DeleteStatementContext) {
        return this.visitDmlStatement('delete', ctx, ctx.expression());
    }

    public visitUndeleteStatement(ctx: UndeleteStatementContext) {
        return this.visitDmlStatement('undelete', ctx, ctx.expression());
    }

    public visitMergeStatement(ctx: MergeStatementContext) {
        return this.visitDmlStatement('merge', ctx, ctx.expression(0));
    }

    private visitDmlStatement(operation: ApexDmlOperationType, ctx: ParserRuleContext, records: ExpressionContext | null) {
        this.addDmlOperation(operation, ctx, records);
        return this.visitChildren(ctx);
    }

    private addDmlOperation(
        operation: ApexDmlOperationType,
        ctx: ParserRuleContext,
        records: ExpressionContext | null | undefined
    ) {
        this.state.dmlOperations.push({
            operation,
            objectType: records ? this.getRecordType(records) : undefined,
            sourceRange: ApexSourceRange.fromToken(ctx)
        });
    }

    private getRecordType(records: ExpressionContext): ApexTypeRef | undefined {
        const primary = records instanceof PrimaryExpressionContext ? records.primary() : undefined;
        if (primary instanceof SoqlPrimaryContext) {
            const query = primary.soqlLiteral()?.query();
            const [ object ] = query ? this.parseQuery(query).objects : [];
            return object ? ApexTypeRef.fromString(object) : undefined;
        }
        const type = this.getType(records);
        const recordType = type && (ApexTypeRef.getElementType(type) ?? type);
        return recordType?.isSystemType ? undefined : recordType;
    }

    private getType(expression: ExpressionContext) {
        return new ExpressionTypeResolver(this.scope).resolve(expression);
    }
}
