import { Token } from "antlr4ng";
import stdNamespaceData from './standardNamespace.json';

export type ApexAccessModifier = 'global' | 'public' | 'protected' | 'private';
export type ApexClassModifier = 'virtual' | 'abstract';
export type ApexSharingModifier = 'without' | 'with' | 'inherited';
export type ApexMethodModifier = 'static' | 'final' | 'webservice' | 'override' | 'testmethod';
export type ApexFieldModifier = 'transient' | 'final' | 'static';
export type ApexPropertyModifier = 'transient' | 'static';
export type ApexModifier = ApexAccessModifier | ApexClassModifier | ApexSharingModifier | ApexMethodModifier | ApexFieldModifier;

export interface ApexSourceLocation {
    line: number;
    column: number;
}

export interface ApexSourceRange {
    start: ApexSourceLocation;
    stop: ApexSourceLocation;
}

export interface SourceFragment {
    sourceRange: ApexSourceRange;
}

export namespace ApexSourceRange {
    export const empty = { start: { line: -1, column: -1 }, stop: { line: -1, column: -1 } };

    /**
     * Get the Range of the tokens to which the specified context refers.
     * @param context Context to get the range for
     * @returns The range of the tokens to which the specified context refers
     */
    export function fromToken(context: { start: Token | null, stop: Token | null }) : ApexSourceRange {
        return {
            start: {
                line: context.start?.line ?? -1,
                column: (context.start?.column ?? -2) + 1
            },
            stop: {
                line: context.stop?.line ?? -1,
                column: (context.stop?.column ?? -3) + 2
            }
        };
    }
}

/**
 * Argument passed to an annotation.
 */
export interface ApexAnnotationArgument {
    /** Name of the argument, `undefined` for a single unnamed argument such as in `@SuppressWarnings('PMD')`. */
    name?: string;
    /** Value of the argument as written in the source; the quotes around a string literal are removed. */
    value: string;
}

/**
 * Annotation on a declaration, for example `@AuraEnabled(cacheable=true)`.
 */
export interface ApexAnnotation {
    /** Name of the annotation as written in the source, without the `@`. */
    name: string;
    arguments: ApexAnnotationArgument[];
}

/**
 * Information shared by all declarations that can be documented and annotated.
 */
export interface ApexDeclaration extends SourceFragment {
    annotations: ApexAnnotation[];
    /** Text of the ApexDoc comment directly before the declaration, without comment delimiters and leading asterisks. */
    docComment?: string;
}

export interface ApexInterface extends ApexDeclaration {
    name: string;
    access?: ApexAccessModifier;
    extends: ApexTypeRef[];
    methods: ApexMethod[];
    properties: ApexProperty[];
    fields: ApexField[];
    refs: ApexTypeRef[];
}

export interface ApexEnum extends ApexDeclaration {
    name: string;
    access?: ApexAccessModifier;
    /** Names of the enum constants in the order in which they are declared. */
    values: string[];
}

export interface ApexClass extends ApexDeclaration {
    name: string;
    isTest?: boolean;
    isAbstract?: boolean;
    isVirtual?: boolean;
    methods: ApexMethod[];
    properties: ApexProperty[];
    fields: ApexField[];
    constructors: ApexConstructor[];
    /** Static and instance initializer blocks in the order in which they are declared. */
    initializers: ApexInitializer[];
    /** Modifiers of the class itself, excluding the access and sharing modifiers. */
    modifiers: ApexClassModifier[];
    implements: ApexTypeRef[];
    access?: ApexAccessModifier;
    type?: ApexClassModifier;
    sharing?: ApexSharingModifier;
    extends?: ApexTypeRef;
    nested: ApexClass[];
    nestedInterfaces: ApexInterface[];
    nestedEnums: ApexEnum[];
    refs: ApexTypeRef[];
}

/**
 * Code body with everything that is used in it, including usages in nested blocks.
 */
export interface ApexBody extends ApexBlock {
    localVariables: ApexLocalVariable[];
    refs: ApexTypeRef[]; // References to other things
    calls: ApexMethodCall[];
    queries: ApexQuery[];
    dmlOperations: ApexDmlOperation[];
}

/**
 * Initializer block of a class, for example `static { ... }`.
 */
export interface ApexInitializer extends ApexBody {
    isStatic: boolean;
}

export interface ApexConstructor extends ApexBody, ApexDeclaration {
    name: string;
    parameters: ApexMethodParameter[];
    access?: ApexAccessModifier;
    modifiers: ApexMethodModifier[];
    /** Names of the annotations on the constructor, see `annotations` for the arguments. */
    decorators: string[];
}

export interface ApexMethod extends ApexBody, ApexDeclaration {
    name: string;
    isTest?: boolean;
    isAbstract?: boolean;
    isVirtual?: boolean;
    returnType: ApexTypeRef;
    parameters: ApexMethodParameter[];
    access?: ApexAccessModifier;
    modifiers: ApexMethodModifier[];
    /** Names of the annotations on the method, see `annotations` for the arguments. */
    decorators: string[];
}

export type ApexTriggerEvent = `${'before' | 'after'} ${'insert' | 'update' | 'delete' | 'undelete'}`;

export interface ApexTrigger extends ApexBody {
    name: string;
    /** Name of the object on which the trigger is declared. */
    object: string;
    events: ApexTriggerEvent[];
    /** Text of the ApexDoc comment directly before the trigger, without comment delimiters and leading asterisks. */
    docComment?: string;
}

/**
 * Call of a method, or of another constructor through `this(...)` or `super(...)`.
 * The source range starts at the method name and ends at the closing parenthesis.
 */
export interface ApexMethodCall extends SourceFragment {
    /** Name of the called method as written in the source; `this` or `super` for constructor calls. */
    name: string;
    /** Source text of the expression on which the method is called, `undefined` for unqualified calls such as `other()`. */
    receiver?: string;
    /**
     * Declared type of the receiver. For unqualified calls this is the class on which the method is called.
     *
     * `undefined` when the type is not certain. This includes names that are not declared in the source of a class that
     * extends another class: these can be a class name or an inherited field. Unqualified calls of methods that are not
     * declared in such a class can be calls of an inherited method.
     */
    receiverType?: ApexTypeRef;
    argumentCount: number;
}

/**
 * Inline SOQL query.
 */
export interface ApexQuery extends SourceFragment {
    /**
     * Distinct names of the queried objects, including those in semi-joins and anti-joins.
     * Child relationships queried in the select list are not objects and are left out.
     */
    objects: string[];
}

export type ApexDmlOperationType = 'insert' | 'update' | 'upsert' | 'delete' | 'undelete' | 'merge';

/**
 * DML statement or call of the equivalent `Database` method.
 */
export interface ApexDmlOperation extends SourceFragment {
    operation: ApexDmlOperationType;
    /** Type of the changed records, `undefined` when it is not certain or when it is the generic `SObject`. */
    objectType?: ApexTypeRef;
}

export interface ApexLocalVariable extends SourceFragment {
    name: string;
    type: ApexTypeRef;
}

export interface ApexBlock extends SourceFragment {
    localVariables?: ApexLocalVariable[];
    refs?: ApexTypeRef[]; // References to other things
    blocks?: ApexBlock[];
    /** Method calls in the body and its nested blocks; only set on the outermost block of a body. */
    calls?: ApexMethodCall[];
    /** SOQL queries in the body and its nested blocks; only set on the outermost block of a body. */
    queries?: ApexQuery[];
    /** DML operations in the body and its nested blocks; only set on the outermost block of a body. */
    dmlOperations?: ApexDmlOperation[];
}

export interface ApexProperty extends ApexDeclaration {
    name: string;
    type: ApexTypeRef;
    getter?: ApexBlock,
    setter?: ApexBlock,
    isStatic?: boolean;
    isTransient?: boolean;
    access?: ApexAccessModifier;
    modifiers?: ApexFieldModifier[];
}

export interface ApexField extends ApexDeclaration {
    name: string | string[];
    type: ApexTypeRef;
    /** What is used in the initial value; covers all initial values when multiple fields are declared at once. */
    initializer?: ApexBody;
    isStatic?: boolean;
    isFinal?: boolean;
    isTransient?: boolean;
    access?: ApexAccessModifier;
    modifiers?: ApexFieldModifier[];
}

/**
 * How a type is used. In the references of a class, `nested` is a type that is only used by its nested classes.
 */
export type ApexTypeRefSource = 
    'nested' |
    'new' |
    'extends' |
    'implements' |
    'field' |
    'parameter' |
    'classVariable' |
    'localVariable' |
    'property' |
    'identifier';

export interface ApexTypeRef {
    /** Namespace or outer class with which the type name is qualified in the source. */
    namespace?: string;
    name: string;
    genericArguments?: ApexTypeRef[];
    isSystemType: boolean;
    source?: ApexTypeRefSource;
}

export namespace ApexTypeRef {

    const primitiveTypes: readonly string[] = [
        'string',
        'boolean',
        'integer',
        'decimal',
        'long',
        'double',
        'date',
        'datetime',
        'time',
        'id'
    ];

    const systemTypes: readonly string[] = [
        'map',
        'set',
        'list',
        'void',
        'object',
        'sobject',
        'blob'
    ];

    const standardNamespaces: readonly string[] = stdNamespaceData.map((namespace: string) => namespace.toLowerCase());

    export function fromString(name: string, source?: ApexTypeRefSource): ApexTypeRef {
        return { name, isSystemType: isSystemType(name), source };
    }

    /**
     * Create a type reference from a name that can be prefixed by a namespace or an outer class.
     * @param qualifiedName Name of the type, for example `System.DmlException`
     * @returns Type reference with the prefix as namespace
     */
    export function fromQualifiedName(qualifiedName: string): ApexTypeRef {
        const separator = qualifiedName.lastIndexOf('.');
        const typeRef = fromString(qualifiedName.substring(separator + 1));
        return separator < 0 ? typeRef : { ...typeRef, namespace: qualifiedName.substring(0, separator) };
    }

    /**
     * Create a reference to a `List` of the specified type.
     */
    export function listOf(elementType: ApexTypeRef): ApexTypeRef {
        return { ...fromString('List'), genericArguments: [ elementType ] };
    }

    /**
     * Get the type of the elements in a `List` or `Set`.
     * @returns The type of the elements or `undefined` when the specified type is not a `List` or `Set`
     */
    export function getElementType(type: ApexTypeRef): ApexTypeRef | undefined {
        const isBuiltIn = !type.namespace || type.namespace.toLowerCase() === 'system';
        const isCollection = isBuiltIn && [ 'list', 'set' ].includes(type.name.toLowerCase());
        return isCollection ? type.genericArguments?.[0] : undefined;
    }

    export function isPrimitiveType(typeName: string): boolean {
        return systemTypes.includes(typeName.toLowerCase()) ||
            primitiveTypes.includes(typeName.toLowerCase());
    }

    export function isSystemType(typeName: string): boolean {
        return systemTypes.includes(typeName.toLowerCase()) ||
            primitiveTypes.includes(typeName.toLowerCase());
    }

    export function isStandardNamespace(ns: string): boolean {
        return standardNamespaces.includes(ns.split('.').shift()!.toLowerCase());
    }
}

export interface ApexMethodParameter {
    name: string;
    type: ApexTypeRef;
}

/**
 * Error reported by the lexer or parser. The location has a 1-based line and column.
 */
export interface ApexSyntaxError extends ApexSourceLocation {
    message: string;
}

export interface ApexCompilationUnit {
    /** Top-level classes and the classes nested in these; nested classes are named `Outer.Inner`. */
    classes: ApexClass[];
    /** Top-level interfaces and the interfaces nested in a class; nested interfaces are named `Outer.Inner`. */
    interfaces: ApexInterface[];
    /** Top-level enums and the enums nested in a class; nested enums are named `Outer.Inner`. */
    enums: ApexEnum[];
    triggers: ApexTrigger[];
    /** Syntax errors in the source. The rest of the result can be incomplete when there are any. */
    syntaxErrors: ApexSyntaxError[];
}
