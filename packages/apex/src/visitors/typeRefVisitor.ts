import { TerminalNode } from "antlr4ng";
import { TypeArgumentsContext, TypeRefContext } from "../grammar";
import { ApexTypeRef } from "../types";
import { ApexSyntaxTreeVisitor } from "./syntaxTreeVisitor";
import { TypeListVisitor } from "./typeListVisitor";

export class TypeRefVisitor extends ApexSyntaxTreeVisitor<ApexTypeRef> {
    constructor(state: Partial<ApexTypeRef> = {}) {
        super(state as ApexTypeRef);
    }

    public visitTypeRef(ctx: TypeRefContext) {
        const typeNames = ctx.typeName();
        typeNames[typeNames.length - 1]?.accept(this);
        if (typeNames.length > 1) {
            this.state.namespace = typeNames.slice(0, -1).map(typeName => typeName.getText()).join('.');
        }
        ctx.arraySubscripts()?.LBRACK().forEach(() => this.wrapInList());
        return this.state;
    }

    private wrapInList() {
        const { name, namespace, isSystemType, genericArguments } = this.state;
        const elementType: ApexTypeRef = { name, isSystemType };
        if (namespace) {
            elementType.namespace = namespace;
        }
        if (genericArguments) {
            elementType.genericArguments = genericArguments;
        }
        delete this.state.namespace;
        Object.assign(this.state, ApexTypeRef.listOf(elementType), { source: this.state.source });
    }

    public visitTypeArguments(ctx: TypeArgumentsContext) {
        this.state.genericArguments = (ctx.typeList() && new TypeListVisitor().visit(ctx.typeList()!)) ?? undefined;
        return this.state;
    }

    public visitTerminal(node: TerminalNode) {
        this.state.name = node.getText();
        this.state.isSystemType = ApexTypeRef.isSystemType(this.state.name);
        return this.state;
    }
}