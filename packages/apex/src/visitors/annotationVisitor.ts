import { AnnotationContext, ElementValueContext, ElementValuePairContext } from "../grammar";
import { ApexAnnotation } from "../types";
import { getSourceText } from "../sourceText";
import { ApexSyntaxTreeVisitor } from "./syntaxTreeVisitor";

export class AnnotationVisitor extends ApexSyntaxTreeVisitor<ApexAnnotation> {
    constructor(state?: ApexAnnotation) {
        super(state ?? { name: '', arguments: [] });
    }

    public visitAnnotation(ctx: AnnotationContext) {
        this.state.name = ctx.qualifiedName()?.getText() ?? '';
        ctx.elementValuePairs()?.accept(this);
        ctx.elementValue()?.accept(this);
        return this.state;
    }

    public visitElementValuePair(ctx: ElementValuePairContext) {
        this.state.arguments.push({ name: ctx.id()?.getText(), value: this.getValue(ctx.elementValue()) });
        return this.state;
    }

    public visitElementValue(ctx: ElementValueContext) {
        this.state.arguments.push({ value: this.getValue(ctx) });
        return this.state;
    }

    private getValue(ctx: ElementValueContext | null) {
        return getSourceText(ctx).replace(/^'([^]*)'$/, '$1');
    }
}
