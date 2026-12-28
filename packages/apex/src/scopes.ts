import { stringEqualsIgnoreCase } from '@vlocode/util';
import { ClassBodyContext } from './grammar';
import { ApexClass, ApexTypeRef } from './types';

/**
 * Result of looking up a variable: the declared type, `uncertain` when the variable
 * can be inherited from a class outside of the source or `undefined` when there is no such variable.
 */
export type VariableLookup = ApexTypeRef | 'uncertain' | undefined;

/**
 * Members of a class that are visible to the code in that class and in its nested classes. All names are case-insensitive.
 */
export class ClassScope {

    private readonly variables = new Map<string, { type: ApexTypeRef, isStatic: boolean }>();
    private readonly methodNames = new Set<string>();
    private readonly nestedTypeNames = new Set<string>();

    /** Type of `this` */
    public readonly type: ApexTypeRef;

    /** Type of `super`, `undefined` when the class does not extend another class */
    public readonly superType?: ApexTypeRef;

    /**
     * @param classInfo Class of which the name, super class, fields and properties are already parsed
     * @param body Body of the class
     * @param outer Scope of the class in which the class is nested
     */
    constructor(classInfo: ApexClass, body: ClassBodyContext, private readonly outer?: ClassScope) {
        this.type = outer ? outer.getNestedType(classInfo.name) : ApexTypeRef.fromString(classInfo.name);
        this.superType = classInfo.extends;

        for (const { name, type, isStatic } of [ ...classInfo.fields, ...classInfo.properties ]) {
            for (const variableName of [ name ].flat()) {
                this.variables.set(variableName.toLowerCase(), { type, isStatic: !!isStatic });
            }
        }

        for (const declaration of body.classBodyDeclaration()) {
            const member = declaration.memberDeclaration();
            const nestedType = member?.classDeclaration() ?? member?.interfaceDeclaration() ?? member?.enumDeclaration();
            this.addName(this.nestedTypeNames, nestedType?.id()?.getText());
            this.addName(this.methodNames, member?.methodDeclaration()?.id()?.getText());
        }
    }

    private addName(names: Set<string>, name: string | undefined) {
        if (name) {
            names.add(name.toLowerCase());
        }
    }

    private getNestedType(name: string): ApexTypeRef {
        return { ...ApexTypeRef.fromString(name), namespace: this.type.name };
    }

    /**
     * Find a field or property that can be accessed by its name from the code in this class.
     */
    public findVariable(name: string): VariableLookup {
        return this.findOwnVariable(name) ?? this.outer?.findStaticVariable(name);
    }

    private findOwnVariable(name: string): VariableLookup {
        return this.variables.get(name.toLowerCase())?.type ?? (this.superType && 'uncertain');
    }

    private findStaticVariable(name: string): VariableLookup {
        const variable = this.variables.get(name.toLowerCase());
        return variable?.isStatic ? variable.type : this.superType && 'uncertain';
    }

    /**
     * Get the type to which a class name in this class refers.
     */
    public getClassType(name: string): ApexTypeRef {
        if (this.nestedTypeNames.has(name.toLowerCase())) {
            return this.getNestedType(name);
        }
        return this.outer?.getClassType(name) ?? ApexTypeRef.fromString(name);
    }

    /**
     * Get the type of a field, property or nested type of this class or the outer class.
     * @param type Type of the class that has the member
     * @param memberName Name of the member
     * @returns Type of the member or `undefined` when the class or its member is not known
     */
    public getMemberType(type: ApexTypeRef, memberName: string): ApexTypeRef | undefined {
        if (!this.isSameType(type)) {
            return this.outer?.getMemberType(type, memberName);
        }
        const variable = this.findOwnVariable(memberName);
        if (variable) {
            return variable === 'uncertain' ? undefined : variable;
        }
        return this.nestedTypeNames.has(memberName.toLowerCase()) ? this.getNestedType(memberName) : undefined;
    }

    private isSameType(type: ApexTypeRef) {
        return stringEqualsIgnoreCase(type.name, this.type.name)
            && (!type.namespace || stringEqualsIgnoreCase(type.namespace, this.type.namespace));
    }

    /**
     * Get the class on which a method is called when the call has no receiver.
     * @param name Name of the method
     * @returns This class, the outer class or `undefined` when it is not certain which of these is called or when the method can be inherited
     */
    public getMethodOwner(name: string): ApexTypeRef | undefined {
        const isOwnMethod = this.methodNames.has(name.toLowerCase());
        if (!this.outer) {
            return isOwnMethod || !this.superType ? this.type : undefined;
        }
        const isOuterMethod = this.outer.methodNames.has(name.toLowerCase());
        if (isOwnMethod !== isOuterMethod) {
            if (isOwnMethod) {
                return this.type;
            }
            return this.superType ? undefined : this.outer.type;
        }
        return undefined;
    }
}

/**
 * Variables that are visible in a block of code. All names are case-insensitive.
 */
export class VariableScope {

    private readonly variables = new Map<string, ApexTypeRef>();

    /**
     * @param classScope Scope of the class that contains the code, `undefined` for triggers
     * @param parent Scope of the surrounding block
     */
    constructor(public readonly classScope?: ClassScope, private readonly parent?: VariableScope) {
    }

    /**
     * Create a scope for a nested block.
     */
    public createChild() {
        return new VariableScope(this.classScope, this);
    }

    /**
     * Declare a variable in this scope.
     */
    public declare(name: string, type: ApexTypeRef) {
        this.variables.set(name.toLowerCase(), type);
        return this;
    }

    /**
     * Find a local variable, parameter, field or property by its name.
     */
    public findVariable(name: string): VariableLookup {
        return this.variables.get(name.toLowerCase())
            ?? (this.parent ? this.parent.findVariable(name) : this.classScope?.findVariable(name));
    }

    /**
     * Get the type to which an identifier refers; either the type of a variable or the class with that name.
     * @param name Name of the variable or class
     * @returns The type or `undefined` when it is not certain what the identifier refers to
     */
    public getIdentifierType(name: string): ApexTypeRef | undefined {
        const variable = this.findVariable(name);
        if (variable === 'uncertain') {
            return undefined;
        }
        return variable ?? this.classScope?.getClassType(name) ?? ApexTypeRef.fromString(name);
    }
}
