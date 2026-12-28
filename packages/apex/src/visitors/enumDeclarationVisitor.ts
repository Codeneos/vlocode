import { EnumConstantsContext, EnumDeclarationContext } from "../grammar";
import { ApexEnum, ApexSourceRange } from "../types";
import { DeclarationVisitor } from "./declarationVisitor";

export class EnumDeclarationVisitor extends DeclarationVisitor<ApexEnum> {
    constructor(state?: ApexEnum) {
        super(state ?? {
            name: '',
            values: [],
            annotations: [],
            sourceRange: ApexSourceRange.empty
        });
    }

    protected addModifier() {
        // Enums only support access modifiers
    }

    public visitEnumDeclaration(ctx: EnumDeclarationContext) {
        this.state.name = ctx.id()?.getText() ?? '';
        ctx.enumConstants()?.accept(this);
        return this.state;
    }

    public visitEnumConstants(ctx: EnumConstantsContext) {
        this.state.values = ctx.id().map(id => id.getText());
        return this.state;
    }
}
