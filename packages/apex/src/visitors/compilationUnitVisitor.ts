import { ApexSyntaxTreeVisitor } from "./syntaxTreeVisitor";
import { ClassDeclarationVisitor } from "./classDeclarationVisitor";
import { EnumDeclarationVisitor } from "./enumDeclarationVisitor";
import { InterfaceDeclarationVisitor } from "./interfaceDeclarationVisitor";
import { TriggerDeclarationVisitor } from "./triggerDeclarationVisitor";
import { ApexClass, ApexCompilationUnit, ApexDeclaration, ApexSourceRange } from "../types";
import { DocCommentReader } from "../docCommentReader";
import { TriggerUnitContext, TypeDeclarationContext } from "../grammar";

export class CompilationUnitVisitor extends ApexSyntaxTreeVisitor<ApexCompilationUnit> {
    constructor(private readonly docComments: DocCommentReader, state?: ApexCompilationUnit) {
        super(state ?? { classes: [], interfaces: [], enums: [], triggers: [], syntaxErrors: [] });
    }

    public visitTriggerUnit(ctx: TriggerUnitContext) {
        const trigger = new TriggerDeclarationVisitor().visitTriggerUnit(ctx);
        // The last token of the context is the end of the file
        trigger.sourceRange = ApexSourceRange.fromToken({ start: ctx.start, stop: ctx.block()?.stop ?? ctx.stop });
        trigger.docComment = this.docComments.getDocComment(ctx);
        this.state.triggers.push(trigger);
        return this.state;
    }

    public visitTypeDeclaration(ctx: TypeDeclarationContext) {
        if (ctx.classDeclaration()) {
            const classInfo = new ClassDeclarationVisitor(this.docComments).visit(ctx);
            if (classInfo) {
                this.addClass(this.addSourceInfo(classInfo, ctx));
            }
        } else if (ctx.interfaceDeclaration()) {
            const interfaceInfo = new InterfaceDeclarationVisitor(this.docComments).visit(ctx);
            if (interfaceInfo) {
                this.state.interfaces.push(this.addSourceInfo(interfaceInfo, ctx));
            }
        } else if (ctx.enumDeclaration()) {
            const enumInfo = new EnumDeclarationVisitor().visit(ctx);
            if (enumInfo) {
                this.state.enums.push(this.addSourceInfo(enumInfo, ctx));
            }
        }
        return this.state;
    }

    private addSourceInfo<T extends ApexDeclaration>(declaration: T, ctx: TypeDeclarationContext): T {
        declaration.sourceRange = ApexSourceRange.fromToken(ctx);
        declaration.docComment = this.docComments.getDocComment(ctx);
        return declaration;
    }

    private addClass(classInfo: ApexClass) {
        this.state.classes.push(classInfo);

        // add nested types to the top level
        const qualifyName = <T extends { name: string }>(nested: T) => ({ ...nested, name: `${classInfo.name}.${nested.name}` });
        this.state.classes.push(...classInfo.nested.map(qualifyName));
        this.state.interfaces.push(...classInfo.nestedInterfaces.map(qualifyName));
        this.state.enums.push(...classInfo.nestedEnums.map(qualifyName));
    }
}
