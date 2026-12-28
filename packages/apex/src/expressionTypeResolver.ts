import {
    ArrayExpressionContext, CastExpressionContext, CreatorContext, DotExpressionContext, ExpressionContext, IdPrimaryContext, NewExpressionContext,
    PrimaryExpressionContext, SubExpressionContext, SuperPrimaryContext, ThisPrimaryContext
} from './grammar';
import { VariableScope } from './scopes';
import { ApexTypeRef } from './types';
import { TypeListVisitor } from './visitors/typeListVisitor';
import { TypeRefVisitor } from './visitors/typeRefVisitor';

/**
 * Determines the declared type of expressions from the source alone. Expressions
 * for which this requires knowledge of other classes, such as method calls, have no type.
 */
export class ExpressionTypeResolver {

    constructor(private readonly scope: VariableScope) {
    }

    /**
     * Get the declared type of an expression.
     * @returns The type or `undefined` when it is not certain
     */
    public resolve(expression: ExpressionContext | null): ApexTypeRef | undefined {
        if (expression instanceof PrimaryExpressionContext) {
            return this.resolvePrimary(expression);
        }
        if (expression instanceof SubExpressionContext) {
            return this.resolve(expression.expression());
        }
        if (expression instanceof CastExpressionContext) {
            return expression.typeRef()?.accept(new TypeRefVisitor()) ?? undefined;
        }
        if (expression instanceof NewExpressionContext) {
            return this.resolveCreator(expression.creator());
        }
        if (expression instanceof ArrayExpressionContext) {
            const listType = this.resolve(expression.expression(0));
            return listType && ApexTypeRef.getElementType(listType);
        }
        if (expression instanceof DotExpressionContext) {
            const memberName = expression.anyId()?.getText();
            const ownerType = memberName && this.resolve(expression.expression());
            return ownerType ? this.scope.classScope?.getMemberType(ownerType, memberName) : undefined;
        }
        return undefined;
    }

    private resolvePrimary(expression: PrimaryExpressionContext) {
        const primary = expression.primary();
        if (primary instanceof ThisPrimaryContext) {
            return this.scope.classScope?.type;
        }
        if (primary instanceof SuperPrimaryContext) {
            return this.scope.classScope?.superType;
        }
        if (primary instanceof IdPrimaryContext) {
            return this.scope.getIdentifierType(primary.getText());
        }
        return undefined;
    }

    private resolveCreator(creator: CreatorContext | null): ApexTypeRef | undefined {
        const names = creator?.createdName()?.idCreatedNamePair() ?? [];
        if (!names.length) {
            return undefined;
        }
        const type = ApexTypeRef.fromQualifiedName(names.map(name => name.anyId()?.getText()).join('.'));
        const genericArguments = names[names.length - 1].typeList()?.accept(new TypeListVisitor());
        if (genericArguments) {
            type.genericArguments = genericArguments;
        }
        return creator?.arrayCreatorRest() ? ApexTypeRef.listOf(type) : type;
    }
}
