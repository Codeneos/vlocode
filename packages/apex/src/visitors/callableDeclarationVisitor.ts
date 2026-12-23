import { AnnotationContext, BlockContext, FormalParametersContext } from "../grammar";
import { ApexConstructor, ApexMethod } from "../types";
import { BlockVisitor } from "./blockVisitor";
import { FormalParameterVisitor } from "./formalParameterVisitor";

/**
 * Visits the parts that methods and constructors have in common.
 */
export abstract class CallableDeclarationVisitor<T extends ApexMethod | ApexConstructor> extends BlockVisitor<T> {

    public visitBlock(ctx: BlockContext) {
        return new BlockVisitor(this.state).visitChildren(ctx);
    }

    public visitAnnotation(ctx: AnnotationContext) {
        super.visitAnnotation(ctx);
        this.state.decorators = this.state.annotations.map(annotation => annotation.name);
        return this.state;
    }

    public visitFormalParameters(ctx: FormalParametersContext) {
        ctx.formalParameterList()?.formalParameter().forEach(parameter => {
            this.state.parameters.push(parameter.accept(new FormalParameterVisitor())!);
        });
        this.addRef(this.state.parameters.map(p => p.type), 'parameter');
        return this.state;
    }
}
