import { InterfaceDeclarationContext, InterfaceMethodDeclarationContext } from "../grammar";
import { ApexInterface, ApexSourceRange } from "../types";
import { DocCommentReader } from "../docCommentReader";
import { DeclarationVisitor } from "./declarationVisitor";
import { MethodDeclarationVisitor } from "./methodDeclarationVisitor";
import { TypeListVisitor } from "./typeListVisitor";

export class InterfaceDeclarationVisitor extends DeclarationVisitor<ApexInterface> {
    constructor(private readonly docComments: DocCommentReader, state?: ApexInterface) {
        super(state ?? {
            name: '',
            extends: [],
            methods: [],
            properties: [],
            fields: [],
            refs: [],
            annotations: [],
            sourceRange: ApexSourceRange.empty
        });
    }

    protected addModifier() {
        // Interfaces only support access modifiers
    }

    public visitInterfaceDeclaration(ctx: InterfaceDeclarationContext) {
        this.state.name = ctx.id()?.getText() ?? '';
        this.state.extends = ctx.typeList()?.accept(new TypeListVisitor()) ?? [];
        this.addRef(this.state.extends, 'extends');
        ctx.interfaceBody()?.accept(this);
        return this.state;
    }

    public visitInterfaceMethodDeclaration(ctx: InterfaceMethodDeclarationContext) {
        const method = new MethodDeclarationVisitor().visitInterfaceMethodDeclaration(ctx);
        method.sourceRange = ApexSourceRange.fromToken(ctx);
        method.docComment = this.docComments.getDocComment(ctx);
        this.addRef(method.returnType);
        this.addRef(method.refs);
        this.state.methods.push(method);
        return this.state;
    }
}
