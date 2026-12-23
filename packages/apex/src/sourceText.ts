import { ParserRuleContext } from 'antlr4ng';

/**
 * Get the text of a node as written in the source, unlike `getText()` this includes white space and comments.
 * @param node Node to get the text of
 * @returns Source text or an empty string when the node is missing or empty because of a syntax error
 */
export function getSourceText(node: ParserRuleContext | null): string {
    if (!node?.start || !node.stop || node.stop.stop < node.start.start) {
        return '';
    }
    return node.start.inputStream?.getTextFromRange(node.start.start, node.stop.stop) ?? '';
}
