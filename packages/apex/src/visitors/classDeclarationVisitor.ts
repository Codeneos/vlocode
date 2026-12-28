import { ApexBlock, ApexBody, ApexClass, ApexSourceRange, ApexTypeRef } from "../types";
import { ParserRuleContext } from "antlr4ng";
import { DocCommentReader } from "../docCommentReader";
import { ClassScope, VariableScope } from "../scopes";
import { MethodDeclarationVisitor } from "./methodDeclarationVisitor";
import { TypeRefVisitor } from "./typeRefVisitor";
import { DeclarationVisitor } from "./declarationVisitor";
import { FieldDeclarationVisitor } from "./fieldDeclarationVisitor";
import { AnnotationContext, ClassBodyContext, ClassBodyDeclarationContext, ClassDeclarationContext, ConstructorDeclarationContext, EnumDeclarationContext, FieldDeclarationContext, InterfaceDeclarationContext, MemberDeclarationContext, MethodDeclarationContext, ModifierContext, PropertyDeclarationContext } from "../grammar";
import { stringEqualsIgnoreCase } from "@vlocode/util";
import { PropertyDeclarationVisitor } from "./propertyDeclarationVisitor";
import { BlockVisitor } from "./blockVisitor";
import { BodyUsageVisitor } from "./bodyUsageVisitor";
import { ConstructorDeclarationVisitor } from "./constructorDeclarationVisitor";
import { EnumDeclarationVisitor } from "./enumDeclarationVisitor";
import { InterfaceDeclarationVisitor } from "./interfaceDeclarationVisitor";

export class ClassDeclarationVisitor extends DeclarationVisitor<ApexClass> {

    private scope?: ClassScope;

    constructor(private readonly docComments: DocCommentReader, private readonly outerScope?: ClassScope, state?: ApexClass) {
        super(state ?? {
            name: '',
            methods: [],
            properties: [],
            fields: [],
            constructors: [],
            initializers: [],
            modifiers: [],
            annotations: [],
            implements: [],
            extends: undefined,
            nested: [],
            nestedInterfaces: [],
            nestedEnums: [],
            refs: [],
            sourceRange: ApexSourceRange.empty,
        });
    }

    public visitAnnotation(ctx: AnnotationContext): ApexClass {
        if (ctx.qualifiedName()?.getText().toLowerCase() === 'istest') {
            this.state.isTest = true;
        }
        return super.visitAnnotation(ctx);
    }

    public visitModifier(ctx: ModifierContext) {
        if (ctx.ABSTRACT()) {
            this.state.isAbstract = true;
        }
        if (ctx.VIRTUAL()) {
            this.state.isVirtual = true;
        }
        return this.visitSharingModifier(ctx) ? this.state : super.visitModifier(ctx);
    }

    private visitSharingModifier(ctx: ModifierContext): boolean {
        if (ctx.WITH()) {
            this.state.sharing = 'with';
        } else if (ctx.WITHOUT()) {
            this.state.sharing = 'without';
        } else if (ctx.INHERITED()) {
            this.state.sharing = 'inherited';
        } else if (!ctx.SHARING()) {
            return false;
        }
        return true;
    }

    public visitClassDeclaration(ctx: ClassDeclarationContext): ApexClass {
        this.state.name = ctx.id()?.getText() ?? '';

        if (ctx.EXTENDS()) {
            // Parse `extends XXX`
            const extendedType = ctx.typeRef()?.accept(new TypeRefVisitor());
            if (extendedType) {
                this.state.extends = extendedType;
                this.addRef(extendedType, 'extends');
            }
        }

        if (ctx.IMPLEMENTS()) {
            // Parse `implements XXX, YYY`
            this.state.implements = ctx.typeList()?.typeRef().map(typeRef => new TypeRefVisitor().visit(typeRef)!) ?? [];
            this.addRef(this.state.implements, 'implements');
        }

        ctx.classBody()?.accept(this);
        return this.state;
    }

    public visitClassBody(ctx: ClassBodyContext): ApexClass {
        // Parse all the fields and properties first so that we know which are locals
        new FieldAndPropertyDeclarationVisitor(this.docComments, this.state).visitChildren(ctx);
        this.scope = new ClassScope(this.state, ctx, this.outerScope);
        // Now visit all members using this visitor
        this.visitChildren(ctx);
        // Update references for all methods and properties
        this.updateReferences();
        this.addNestedClassReferences();
        return this.state;
    }

    private addNestedClassReferences() {
        // What a nested class extends or implements does not apply to this class
        const nestedRefs = this.state.nested.flatMap(nestedClass => nestedClass.refs);
        this.addRef(nestedRefs.map(ref => ({ ...ref, source: 'nested' as const })));
    }

    public visitClassBodyDeclaration(ctx: ClassBodyDeclarationContext) {
        const initializerBlock = ctx.block();
        if (initializerBlock) {
            this.state.initializers.push({
                isStatic: !!ctx.STATIC(),
                ...this.parseInitializer(initializerBlock.statement(), ApexSourceRange.fromToken(ctx))
            });
        }
        ctx.memberDeclaration()?.accept(this);
        return this.state;
    }

    public visitMemberDeclaration(ctx: MemberDeclarationContext) {
        const classDeclaration = ctx.classDeclaration();
        const declaration = ctx.parent;
        if (classDeclaration && declaration instanceof ClassBodyDeclarationContext) {
            const visitor = new ClassDeclarationVisitor(this.docComments, this.scope);
            declaration.modifier().forEach(modifier => modifier.accept(visitor));
            const nestedClass = visitor.visit(classDeclaration);
            if (nestedClass) {
                nestedClass.sourceRange = ApexSourceRange.fromToken(classDeclaration);
                nestedClass.docComment = this.docComments.getDocComment(declaration);
                this.state.nested.push(nestedClass);
            }
            return this.state;
        }
        return this.visitChildren(ctx);
    }

    public visitInterfaceDeclaration(ctx: InterfaceDeclarationContext) {
        const memberContext = ctx.parent?.parent;
        if (memberContext) {
            const nestedInterface = memberContext.accept(new InterfaceDeclarationVisitor(this.docComments));
            if (nestedInterface) {
                nestedInterface.sourceRange = ApexSourceRange.fromToken(memberContext);
                nestedInterface.docComment = this.docComments.getDocComment(memberContext);
                this.state.nestedInterfaces.push(nestedInterface);
            }
        }
        return this.state;
    }

    public visitEnumDeclaration(ctx: EnumDeclarationContext) {
        const memberContext = ctx.parent?.parent;
        if (memberContext) {
            const nestedEnum = memberContext.accept(new EnumDeclarationVisitor());
            if (nestedEnum) {
                nestedEnum.sourceRange = ApexSourceRange.fromToken(memberContext);
                nestedEnum.docComment = this.docComments.getDocComment(memberContext);
                this.state.nestedEnums.push(nestedEnum);
            }
        }
        return this.state;
    }

    public visitFieldDeclaration(ctx: FieldDeclarationContext) {
        // Fields are parsed before all other members, only the usages in the initial values depend on these other members
        const variables = ctx.variableDeclarators()?.variableDeclarator() ?? [];
        const values = variables.map(variable => variable.expression()).filter(value => value !== null);
        const name = variables[0]?.id()?.getText();
        const field = this.state.fields.find(field => stringEqualsIgnoreCase([ field.name ].flat()[0], name));
        if (field && values.length) {
            field.initializer = this.parseInitializer(values, ApexSourceRange.fromToken({
                start: values[0].start,
                stop: values[values.length - 1].stop
            }));
        }
        return this.state;
    }

    private parseInitializer(nodes: ParserRuleContext[], sourceRange: ApexSourceRange): ApexBody {
        const body: ApexBody = { localVariables: [], refs: [], calls: [], queries: [], dmlOperations: [], sourceRange };
        const visitor = new BlockVisitor(body);
        nodes.forEach(node => node.accept(visitor));
        visitor.updateReferences(this.state);
        this.collectUsages(body, nodes);
        return body;
    }

    public visitPropertyDeclaration(ctx: PropertyDeclarationContext) {
        // Properties are parsed before all other members, only the usages in the accessors depend on these other members
        const name = ctx.id()?.getText();
        const property = this.state.properties.find(property => stringEqualsIgnoreCase(property.name, name));
        for (const accessor of property ? ctx.propertyBlock() : []) {
            this.collectUsages(property?.getter, [ accessor.getter()?.block() ]);
            this.collectUsages(property?.setter, [ accessor.setter()?.block() ], [ { name: 'value', type: property!.type } ]);
        }
        return this.state;
    }

    private collectUsages(
        body: ApexBlock | undefined,
        nodes: (ParserRuleContext | null | undefined)[],
        parameters: { name: string, type: ApexTypeRef }[] = []
    ) {
        const presentNodes = nodes.filter(node => !!node);
        if (body && presentNodes.length) {
            const scope = new VariableScope(this.scope);
            parameters.forEach(({ name, type }) => scope.declare(name, type));
            const visitor = new BodyUsageVisitor(body, scope);
            presentNodes.forEach(node => node.accept(visitor));
        }
    }

    public visitConstructorDeclaration(ctx: ConstructorDeclarationContext) {
        const memberContext = ctx.parent?.parent;
        if (memberContext) {
            const visitor = new ConstructorDeclarationVisitor();
            const constructor = visitor.visit(memberContext);
            if (constructor) {
                visitor.updateReferences(this.state);
                this.collectUsages(constructor, [ ctx.block() ], constructor.parameters);
                constructor.sourceRange = ApexSourceRange.fromToken(memberContext);
                constructor.docComment = this.docComments.getDocComment(memberContext);
                this.state.constructors.push(constructor);
            }
        }
        return this.state;
    }

    public visitMethodDeclaration(ctx: MethodDeclarationContext) {
        const memberContext = ctx.parent?.parent;
        if (memberContext) {
            const visitor = new MethodDeclarationVisitor();
            const method = visitor.visit(memberContext);
            if (method) {
                // Remove references to local variables and properties
                visitor.updateReferences(this.state);
                this.collectUsages(method, [ ctx.block() ], method.parameters);
                method.sourceRange = ApexSourceRange.fromToken(memberContext);
                method.docComment = this.docComments.getDocComment(memberContext);
                this.addRef(method.returnType);
                this.addRef(method.refs);
                this.state.methods.push(method);
            }
        }
        return this.state;
    }

    public updateReferences() {
        for (const property of this.state.properties) {
            if (property.getter) {
                new BlockVisitor(property.getter).updateReferences(this.state);
                this.addRef(property.getter?.refs);
            }
            if (property.setter) {
                new BlockVisitor(property.setter).updateReferences(this.state);
                this.addRef(property.setter?.refs);
            }
        }
    }
}

class FieldAndPropertyDeclarationVisitor extends DeclarationVisitor<ApexClass> {
    constructor(private readonly docComments: DocCommentReader, state: ApexClass) {
        super(state);
    }

    public visitClassBodyDeclaration(ctx: ClassBodyDeclarationContext) {
        // Modifiers belong to the member and other members can have fields of their own
        const member = ctx.memberDeclaration();
        (member?.fieldDeclaration() ?? member?.propertyDeclaration())?.accept(this);
        return this.state;
    }

    public visitPropertyDeclaration(ctx: PropertyDeclarationContext): ApexClass {
        const memberContext = ctx.parent?.parent;
        if (memberContext) {
            const property = new PropertyDeclarationVisitor().visit(memberContext);
            if (property) {
                property.sourceRange = ApexSourceRange.fromToken(memberContext);
                property.docComment = this.docComments.getDocComment(memberContext);
                this.addRef(property.type, 'property');
                this.state.properties.push(property);
            }
        }
        return this.state;
    }

    public visitFieldDeclaration(ctx: FieldDeclarationContext) {
        const memberContext = ctx.parent?.parent;
        if (memberContext) {
            const field = new FieldDeclarationVisitor().visit(memberContext);
            if (field) {
                field.sourceRange = ApexSourceRange.fromToken(memberContext);
                field.docComment = this.docComments.getDocComment(memberContext);
                this.addRef(field.type, 'field');
                this.state.fields.push(field);
            }
        }
        return this.state;
    }
}