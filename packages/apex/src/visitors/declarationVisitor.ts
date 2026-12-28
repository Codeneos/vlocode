import { stringEquals } from "@vlocode/util";
import { AnnotationContext, ModifierContext } from "../grammar";
import { ApexAccessModifier, ApexAnnotation, ApexTypeRef, ApexTypeRefSource } from "../types";
import { AnnotationVisitor } from "./annotationVisitor";
import { ApexSyntaxTreeVisitor } from "./syntaxTreeVisitor";

export abstract class DeclarationVisitor<T extends { 
    access?: ApexAccessModifier, 
    modifiers?: string[], 
    annotations?: ApexAnnotation[],
    refs?: ApexTypeRef[] 
}> extends ApexSyntaxTreeVisitor<T> {
    constructor(state: T) {
        super(state);
    }

    public visitModifier(ctx: ModifierContext) {
        const annotation = ctx.annotation();
        if (annotation) {
            this.visitAnnotation(annotation);
        } else if (!this.visitAccessModifier(ctx)) {
            this.addModifier(ctx.getText().toLowerCase());
        }
        return this.state;
    }

    public visitAnnotation(ctx: AnnotationContext) {
        if (!this.state.annotations) {
            this.state.annotations = [];
        }
        this.state.annotations.push(new AnnotationVisitor().visitAnnotation(ctx));
        return this.state;
    }

    protected addModifier(modifier: string) {
        if (!this.state.modifiers) {
            this.state.modifiers = [];
        }
        this.state.modifiers.push(modifier);
    }

    protected visitAccessModifier(ctx: ModifierContext): boolean {
        if (ctx.PUBLIC()) {
            this.state.access = 'public';
        } else if (ctx.PROTECTED()) {
            this.state.access = 'protected';
        } else if (ctx.GLOBAL()) {
            this.state.access = 'global';
        } else if (ctx.PRIVATE()) {
            this.state.access = 'private';
        } else {
            return false;
        }
        return true;
    }

    protected addRef(refs: ApexTypeRef | ApexTypeRef[] | undefined | null, source?: ApexTypeRefSource) {
        if (refs === undefined || refs === null) {
            return;
        }

        if (!this.state.refs) {
            this.state.refs = [];
        }

        for (const ref of Array.isArray(refs) ? refs : [ refs ]) {
            if (ref.name === 'void') {
                continue;
            }
            if (!this.state.refs.find(r => (source === undefined || r.source === source) && stringEquals(r.name, ref.name, { caseInsensitive: true}))) {
                this.state.refs.push({ ...ref, source: source ?? ref.source });
            }
        }
    }
}