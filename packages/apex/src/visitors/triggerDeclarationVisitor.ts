import { TriggerCaseContext, TriggerUnitContext } from "../grammar";
import { ApexSourceRange, ApexTrigger, ApexTriggerEvent } from "../types";
import { VariableScope } from "../scopes";
import { BlockVisitor } from "./blockVisitor";
import { BodyUsageVisitor } from "./bodyUsageVisitor";

export class TriggerDeclarationVisitor extends BlockVisitor<ApexTrigger> {
    constructor(state?: ApexTrigger) {
        super(state ?? {
            name: '',
            object: '',
            events: [],
            localVariables: [],
            refs: [],
            calls: [],
            queries: [],
            dmlOperations: [],
            sourceRange: ApexSourceRange.empty
        });
    }

    public visitTriggerUnit(ctx: TriggerUnitContext) {
        this.state.name = ctx.id(0)?.getText() ?? '';
        this.state.object = ctx._object?.getText() ?? '';
        ctx.triggerCase().forEach(triggerCase => triggerCase.accept(this));

        const block = ctx.block();
        if (block) {
            new BlockVisitor(this.state).visitChildren(block);
            this.updateReferences({ fields: [], properties: [] });
            new BodyUsageVisitor(this.state, new VariableScope()).visit(block);
        }
        return this.state;
    }

    public visitTriggerCase(ctx: TriggerCaseContext) {
        if (ctx._when && ctx._operation) {
            this.state.events.push(`${ctx._when.text} ${ctx._operation.text}`.toLowerCase() as ApexTriggerEvent);
        }
        return this.state;
    }
}
