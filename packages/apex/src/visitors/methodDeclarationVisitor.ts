import { ApexMethod, ApexSourceRange, ApexTypeRef } from "../types";
import { TypeRefVisitor } from "./typeRefVisitor";
import { AnnotationContext, InterfaceMethodDeclarationContext, MethodDeclarationContext, ModifierContext } from "../grammar";
import { CallableDeclarationVisitor } from "./callableDeclarationVisitor";

export class MethodDeclarationVisitor extends CallableDeclarationVisitor<ApexMethod> {
    constructor(state?: ApexMethod) {
        super(state ?? {
            name: '',
            returnType: {
                name: '',
                isSystemType: false
            },
            modifiers: [],
            parameters: [],
            decorators: [],
            annotations: [],
            localVariables: [],
            refs: [],
            calls: [],
            queries: [],
            dmlOperations: [],
            sourceRange: ApexSourceRange.empty,
        });
    }

    public visitAnnotation(ctx: AnnotationContext) {
        super.visitAnnotation(ctx);
        if (ctx.qualifiedName()?.getText().toLowerCase() === 'istest') {
            this.state.isTest = true;
        }
        return this.state;
    }

    public visitModifier(ctx: ModifierContext) {
        if (ctx.TESTMETHOD()) {
            this.state.isTest = true;
        }
        if (ctx.ABSTRACT()) {
            this.state.isAbstract = true;
        }
        if (ctx.VIRTUAL()) {
            this.state.isVirtual = true;
        }
        return super.visitModifier(ctx);
    }

    public visitMethodDeclaration(ctx: MethodDeclarationContext) {
        this.visitSignature(ctx);
        ctx.block()?.accept(this);
        return this.state;
    }

    public visitInterfaceMethodDeclaration(ctx: InterfaceMethodDeclarationContext) {
        ctx.modifier().forEach(modifier => modifier.accept(this));
        this.visitSignature(ctx);
        return this.state;
    }

    private visitSignature(ctx: MethodDeclarationContext | InterfaceMethodDeclarationContext) {
        this.state.name = ctx.id()?.getText() ?? '';
        ctx.formalParameters()?.accept(this);
        if (ctx.VOID()) {
            this.state.returnType = ApexTypeRef.fromString('void');
        } else {
            ctx.typeRef()?.accept(new TypeRefVisitor(this.state.returnType));
        }
    }
}
