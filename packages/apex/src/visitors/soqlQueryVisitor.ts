import { FromNameListContext } from "../grammar";
import { ApexQuery, ApexSourceRange } from "../types";
import { ApexSyntaxTreeVisitor } from "./syntaxTreeVisitor";
import { stringEqualsIgnoreCase } from "@vlocode/util";

/**
 * Collects the objects in the FROM clause of a query and of its semi-joins and anti-joins.
 */
export class SoqlQueryVisitor extends ApexSyntaxTreeVisitor<ApexQuery> {
    constructor(state?: ApexQuery) {
        super(state ?? { objects: [], sourceRange: ApexSourceRange.empty });
    }

    public visitSelectEntry() {
        // A sub query in the select list selects from a child relationship instead of an object
        return this.state;
    }

    public visitFromNameList(ctx: FromNameListContext) {
        for (const fieldName of ctx.fieldName()) {
            // A name with a dot is a relationship of an earlier object, i.e. `FROM Account a, a.Contacts c`
            if (fieldName.soqlId().length === 1) {
                this.addObject(fieldName.getText());
            }
        }
        return this.state;
    }

    public visitBoundExpression() {
        // Queries in a bound expression are separate queries
        return this.state;
    }

    private addObject(name: string) {
        if (!this.state.objects.some(object => stringEqualsIgnoreCase(object, name))) {
            this.state.objects.push(name);
        }
    }
}
