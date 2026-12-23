import { ConstructorDeclarationContext } from "../grammar";
import { ApexConstructor, ApexSourceRange } from "../types";
import { CallableDeclarationVisitor } from "./callableDeclarationVisitor";

export class ConstructorDeclarationVisitor extends CallableDeclarationVisitor<ApexConstructor> {
    constructor(state?: ApexConstructor) {
        super(state ?? {
            name: '',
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

    public visitConstructorDeclaration(ctx: ConstructorDeclarationContext) {
        this.state.name = ctx.qualifiedName()?.getText() ?? '';
        ctx.formalParameters()?.accept(this);
        ctx.block()?.accept(this);
        return this.state;
    }
}
