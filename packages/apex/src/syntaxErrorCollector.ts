import { ATNSimulator, BaseErrorListener, Recognizer, Token } from 'antlr4ng';
import { ApexSyntaxError } from './types';

/**
 * Collects the errors reported by the Apex lexer and parser.
 */
export class SyntaxErrorCollector extends BaseErrorListener {

    public readonly errors: ApexSyntaxError[] = [];

    public syntaxError<S extends Token, T extends ATNSimulator>(
        _recognizer: Recognizer<T>,
        _offendingSymbol: S | null,
        line: number,
        column: number,
        message: string
    ): void {
        this.errors.push({ message, line, column: column + 1 });
    }
}
