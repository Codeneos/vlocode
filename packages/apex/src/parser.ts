import { CommonTokenStream, CharStream } from 'antlr4ng';

import { ApexCompilationUnit, ApexTypeRef } from "./types";
import { TypeRefCollector } from "./visitors/typeRefCollector";
import { CompilationUnitVisitor } from "./visitors/compilationUnitVisitor";
import { BufferStream } from "./streams";
import { DocCommentReader } from "./docCommentReader";
import { SyntaxErrorCollector } from "./syntaxErrorCollector";
import { ApexParser, ApexLexer, CompilationUnitContext, TriggerUnitContext } from "./grammar";

/**
 * APEX Source code parser and lexer. Provides methods to parse APEX source
 * code into an abstract syntax tree (AST) and to get all referenced types in the source code.
 *
 * @example
 * ```typescript
 * // cu will hold an abstract representation of the code structure of the source files
 * // multiple source files can be parsed at once by concatenating them
 * const cu = new Parser('public class MyClass { } public class OtherClass { }').getCodeStructure();
 * // refs will hold an array of ll external references: [ 'MyClass', 'BaseClass' ];
 * const refs = new Parser('public class MyClass extends BaseClass { private MyOtherClass other; }').getReferencedTypes();
 * ```
 */
export class Parser {

    private readonly syntaxErrors = new SyntaxErrorCollector();
    private tokens: CommonTokenStream;
    private cu: CompilationUnitContext | TriggerUnitContext;

    constructor(private input: Buffer | string) {
    }

    /**
     * Parse a piece of Apex code into an abstract representation of the code structure of an APEX source files. 
     * Returns a {@link ApexCompilationUnit} object that contains all classes, interfaces, enums and triggers defined in the source text. The 
     * source text can be a single file or multiple class files concatenated. A trigger must be the only declaration in the source text.
     *
     * Errors in the source text do not cause an exception, these are listed in `syntaxErrors` of the result.
     * @param code Apex code to parse as a string or buffer (or an array of strings or buffers)
     * @returns An {@link ApexCompilationUnit} describing the code structure
     */
    public getCodeStructure(): ApexCompilationUnit {
        const tree = this.parse();
        const codeStructure = tree.accept(new CompilationUnitVisitor(new DocCommentReader(this.tokens)))!;
        codeStructure.syntaxErrors.push(...this.syntaxErrors.errors);
        return codeStructure;
    }

    /**
     * Get all referenced types in the specified code
     * @param code Apex code to parse
     * @param options Options to control which types are returned
     * @returns An array of unique `ApexTypeRef` objects
     */
    public getReferencedTypes(options?: { excludeSystemTypes?: boolean }): ApexTypeRef[] {
        return this.parse().accept(new TypeRefCollector(options))!;
    }

    private parse() {
        if (!this.cu) {
            const lexer = new ApexLexer(this.createInputStream());
            lexer.addErrorListener(this.syntaxErrors);
            this.tokens = new CommonTokenStream(lexer);

            const parser = new ApexParser(this.tokens);
            parser.addErrorListener(this.syntaxErrors);
            this.cu = this.tokens.LA(1) === ApexLexer.TRIGGER ? parser.triggerUnit() : parser.compilationUnit();
        }
        return this.cu;
    }

    private createInputStream() {
        if (typeof this.input === 'string') {
            return CharStream.fromString(this.input);
        }
        return new BufferStream(this.input);
    }
}