import { CommonTokenStream, ParserRuleContext } from 'antlr4ng';
import { ApexLexer } from './grammar';

/**
 * Reads the ApexDoc comments that precede declarations from the token stream.
 */
export class DocCommentReader {

    private static readonly commentChannel = ApexLexer.channelNames.indexOf('COMMENT_CHANNEL');

    constructor(private readonly tokens: CommonTokenStream) {
    }

    /**
     * Get the text of the last ApexDoc comment between the declaration and the code before it.
     * @param declaration Declaration including its modifiers
     * @returns Text without comment delimiters and leading asterisks, or `undefined` when there is no such comment
     */
    public getDocComment(declaration: ParserRuleContext): string | undefined {
        if (!declaration.start) {
            return undefined;
        }
        const comment = this.tokens
            .getHiddenTokensToLeft(declaration.start.tokenIndex, DocCommentReader.commentChannel)
            ?.filter(token => token.type === ApexLexer.DOC_COMMENT)
            .pop();
        return this.stripDelimiters(comment?.text ?? '') || undefined;
    }

    private stripDelimiters(comment: string) {
        return comment
            .replace(/^\/\*+/, '')
            .replace(/\*+\/$/, '')
            .split(/\r?\n/)
            .map(line => line.replace(/^\s*\*+ ?/, '').trimEnd())
            .join('\n')
            .trim();
    }
}
