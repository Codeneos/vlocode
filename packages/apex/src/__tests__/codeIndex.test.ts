import 'jest';
import { Parser } from '../parser';
import { ApexMethodCall } from '../types';

describe('ApexParser', () => {

    function parse(code: string) {
        const structure = new Parser(code).getCodeStructure();
        expect(structure.syntaxErrors).toEqual([]);
        return structure;
    }

    function parseMethod(body: string, options?: { parameters?: string, members?: string, extends?: string }) {
        const { classes: [ myClass ] } = parse(`
            public class MyClass ${options?.extends ? `extends ${options.extends}` : ''} {
                ${options?.members ?? ''}
                public void myMethod(${options?.parameters ?? ''}) { ${body} }
            }
        `);
        return myClass.methods.find(method => method.name === 'myMethod')!;
    }

    function receiverTypes(calls: ApexMethodCall[]) {
        return Object.fromEntries(calls.map(call => {
            const { namespace, name } = call.receiverType ?? {};
            return [ call.name, namespace ? `${namespace}.${name}` : name ];
        }));
    }

    describe('triggers', () => {
        it('should parse name, object, events and body', () => {
            const { triggers, classes } = parse(`
                /** Keeps accounts in sync */
                TRIGGER AccountTrigger ON Account (before insert, After Update) {
                    Helper h = new Helper();
                    if (Trigger.isBefore) {
                        h.run(Trigger.new);
                    }
                    for (Contact c : [SELECT Id FROM Contact]) {
                        delete c;
                    }
                }
            `);

            expect(classes).toEqual([]);
            expect(triggers).toHaveLength(1);
            expect(triggers[0]).toMatchObject({
                name: 'AccountTrigger',
                object: 'Account',
                events: [ 'before insert', 'after update' ],
                docComment: 'Keeps accounts in sync',
                localVariables: [ { name: 'h', type: { name: 'Helper' } } ],
                calls: [ { name: 'run', receiver: 'h', receiverType: { name: 'Helper' }, argumentCount: 1 } ],
                queries: [ { objects: [ 'Contact' ] } ],
                dmlOperations: [ { operation: 'delete', objectType: { name: 'Contact' } } ],
                sourceRange: { start: { line: 3, column: 17 }, stop: { line: 11, column: 18 } }
            });
            expect(triggers[0].refs.map(ref => ref.name)).toContain('Helper');
            expect(triggers[0].refs.map(ref => ref.name)).not.toContain('h');
        });
        it('should get referenced types in triggers', () => {
            const refs = new Parser('trigger T on Account (before insert) { new Helper().run(); }').getReferencedTypes();
            expect(refs.map(ref => ref.name)).toEqual([ 'Helper' ]);
        });
        it('should parse triggers from a buffer', () => {
            const { triggers } = new Parser(Buffer.from('trigger T on Account (after undelete) { }')).getCodeStructure();
            expect(triggers).toMatchObject([ { name: 'T', object: 'Account', events: [ 'after undelete' ], calls: [] } ]);
        });
    });

    describe('interfaces and enums', () => {
        const interfaceCode = 'interface Shape extends Base, Other { /** The area */ Decimal area(Integer scale); void draw(); }';
        const interfaceInfo = {
            extends: [ { name: 'Base' }, { name: 'Other' } ],
            methods: [
                { name: 'area', returnType: { name: 'Decimal' }, parameters: [ { name: 'scale', type: { name: 'Integer' } } ], docComment: 'The area' },
                { name: 'draw', returnType: { name: 'void' }, parameters: [] }
            ]
        };

        it('should parse top-level interfaces', () => {
            const { interfaces, classes } = parse(`global ${interfaceCode}`);
            expect(classes).toEqual([]);
            expect(interfaces).toMatchObject([ { ...interfaceInfo, name: 'Shape', access: 'global' } ]);
            expect(interfaces[0].sourceRange.start).toEqual({ line: 1, column: 1 });
        });
        it('should parse top-level enums', () => {
            const { enums } = parse('public enum Color { RED, GREEN } enum None { }');
            expect(enums).toMatchObject([
                { name: 'Color', access: 'public', values: [ 'RED', 'GREEN' ] },
                { name: 'None', values: [] }
            ]);
        });
        it('should parse nested interfaces and enums', () => {
            const { interfaces, enums, classes } = parse(`class Outer { private ${interfaceCode} public enum Color { RED } }`);
            expect(classes[0].nestedInterfaces).toMatchObject([ { ...interfaceInfo, name: 'Shape', access: 'private' } ]);
            expect(classes[0].nestedEnums).toMatchObject([ { name: 'Color', access: 'public', values: [ 'RED' ] } ]);
            expect(interfaces.map(({ name }) => name)).toEqual([ 'Outer.Shape' ]);
            expect(enums.map(({ name }) => name)).toEqual([ 'Outer.Color' ]);
        });
    });

    describe('refs', () => {
        it('should not report what a nested class extends or implements as such for the outer class', () => {
            const { classes: [ outer, inner ] } = parse(`
                class Outer implements Runnable {
                    class Inner extends Base implements Shape, Runnable { Used field; }
                    void run(Used parameter) { }
                }
            `);
            const refsOf = (classInfo: typeof outer) => Object.fromEntries(classInfo.refs.map(ref => [ ref.name, ref.source ]));
            expect(outer.implements.map(({ name }) => name)).toEqual([ 'Runnable' ]);
            expect(outer.extends).toBeUndefined();
            expect(refsOf(outer)).toEqual({ Runnable: 'implements', Used: 'parameter', Base: 'nested', Shape: 'nested' });
            expect(refsOf(inner)).toEqual({ Base: 'extends', Shape: 'implements', Runnable: 'implements', Used: 'field' });
        });
    });

    describe('constructors', () => {
        it('should parse parameters and body', () => {
            const { classes: [ myClass ] } = parse(`
                class MyClass extends Base {
                    @TestVisible
                    private MyClass(final Helper h, String name) {
                        super(name);
                        h.run();
                        insert new Account();
                    }
                    public MyClass() { this(new Helper(), 'x'); }
                }
            `);
            expect(myClass.methods).toEqual([]);
            expect(myClass.constructors).toMatchObject([
                {
                    name: 'MyClass',
                    access: 'private',
                    decorators: [ 'TestVisible' ],
                    modifiers: [],
                    parameters: [ { name: 'h', type: { name: 'Helper' } }, { name: 'name', type: { name: 'String' } } ],
                    calls: [
                        { name: 'super', receiverType: { name: 'Base' }, argumentCount: 1 },
                        { name: 'run', receiverType: { name: 'Helper' }, argumentCount: 0 }
                    ],
                    dmlOperations: [ { operation: 'insert', objectType: { name: 'Account' } } ],
                    sourceRange: { start: { line: 3, column: 21 }, stop: { line: 8, column: 22 } }
                },
                { access: 'public', parameters: [], calls: [ { name: 'this', receiverType: { name: 'MyClass' }, argumentCount: 2 } ] }
            ]);
        });
    });

    describe('calls', () => {
        it('should report name, receiver, argument count and source range', () => {
            const { classes: [ { methods: [ method ] } ] } = parse([
                'class MyClass {',
                '  void run(Order o) {',
                '    o.submit(1, 2);',
                '    this.other();',
                '    other();',
                '    new Foo( 1 )?.bar();',
                '  }',
                '}'
            ].join('\n'));
            expect(method.calls).toMatchObject([
                { name: 'submit', receiver: 'o', argumentCount: 2, sourceRange: { start: { line: 3, column: 7 }, stop: { line: 3, column: 19 } } },
                { name: 'other', receiver: 'this', argumentCount: 0 },
                { name: 'other', argumentCount: 0, sourceRange: { start: { line: 5, column: 5 }, stop: { line: 5, column: 12 } } },
                { name: 'bar', receiver: 'new Foo( 1 )', receiverType: { name: 'Foo' }, argumentCount: 0 }
            ]);
            expect(method.calls[2].receiver).toBeUndefined();
        });
        it('should report chained calls and calls in arguments', () => {
            const { calls } = parseMethod('a.first(b.nested()).second();', { parameters: 'A a, B b' });
            expect(calls.map(call => [ call.name, call.receiver, call.receiverType?.name ])).toEqual([
                [ 'first', 'a', 'A' ],
                [ 'nested', 'b', 'B' ],
                [ 'second', 'a.first(b.nested())', undefined ]
            ]);
        });
        it('should resolve locals, parameters, fields, properties and static classes case-insensitively', () => {
            const { calls } = parseMethod(`
                Local loc;
                LOC.a(); PARAM.b(); Field.c(); PROP.d(); this.FIELD.e(); Helper.f(); myclass.field.g(); items[0].h(); ((Cast) loc).i();
            `, {
                parameters: 'Param param, List<Item> items',
                members: 'static FieldType field; PropType prop { get; set; }'
            });
            expect(receiverTypes(calls)).toEqual({
                a: 'Local', b: 'Param', c: 'FieldType', d: 'PropType', e: 'FieldType', f: 'Helper', g: 'FieldType', h: 'Item', i: 'Cast'
            });
        });
        it('should respect the scope of variables', () => {
            const { calls } = parseMethod(`
                for (First v : items) { v.a(); }
                for (Second v : items) { v.b(); }
                try { v.c(); } catch (System.DmlException v) { v.d(); } catch (Other v) { v.e(); }
                switch on v { when Account v { v.f(); } when else { v.g(); } }
                { Inner v; v.h(); }
                v.i();
            `, { members: 'FieldType v;' });
            expect(receiverTypes(calls)).toEqual({
                a: 'First', b: 'Second', c: 'FieldType', d: 'System.DmlException', e: 'Other', f: 'Account', g: 'FieldType', h: 'Inner', i: 'FieldType'
            });
        });
        it('should treat arrays as lists and keep the outer class of a type', () => {
            const { calls, parameters } = parseMethod('a.size(); b.run(); a[0].go();', { parameters: 'Account[] a, Outer.Inner b' });
            expect(receiverTypes(calls)).toEqual({ size: 'List', run: 'Outer.Inner', go: 'Account' });
            expect(parameters[0].type).toMatchObject({ name: 'List', isSystemType: true, genericArguments: [ { name: 'Account' } ] });
        });
        it('should not guess types that are not certain', () => {
            const { calls } = parseMethod(`
                make().a(); x.y.b(); System.Label.c(); [SELECT Id FROM Account].d(); 'x'.e();
            `, { parameters: 'X x' });
            expect(calls.filter(call => call.name.length === 1).map(call => call.receiverType)).toEqual(Array(5).fill(undefined));
        });
        it('should not resolve names that can be inherited fields', () => {
            const { calls } = parseMethod('helper.a(); own.b(); super.c(); this.d(); this.helper.e();', { extends: 'ns.Base', members: 'Own own;' });
            expect(receiverTypes(calls)).toEqual({ a: undefined, b: 'Own', c: 'ns.Base', d: 'MyClass', e: undefined });
        });
        it('should not attribute calls of methods that can be inherited to the class', () => {
            const body = 'own(); unknown(); this.unknownToo();';
            const members = 'void own() { }';
            expect(receiverTypes(parseMethod(body, { members, extends: 'Base' }).calls)).toEqual({
                own: 'MyClass', unknown: undefined, unknownToo: 'MyClass'
            });
            expect(receiverTypes(parseMethod(body, { members }).calls)).toEqual({
                own: 'MyClass', unknown: 'MyClass', unknownToo: 'MyClass'
            });
        });
        it('should resolve calls in nested classes', () => {
            const { classes } = parse(`
                class Outer {
                    static Shared shared;
                    Hidden hidden;
                    void outerMethod() { Inner.a(); Outer.Inner.b(); }
                    static void both() { }
                    static void outerOnly() { }
                    class Inner {
                        void innerOnly() { }
                        void both() { }
                        void run() { shared.c(); this.d(); innerOnly(); outerOnly(); both(); unknown(); Hidden.e(); }
                    }
                    class Sub extends Base {
                        void run() { shared.f(); outerOnly(); }
                    }
                }
            `);
            const [ outer, inner, sub ] = classes;
            const callsOf = (classInfo: typeof outer, name: string) => receiverTypes(classInfo.methods.find(m => m.name === name)!.calls);
            expect(callsOf(outer, 'outerMethod')).toEqual({ a: 'Outer.Inner', b: 'Outer.Inner' });
            expect(callsOf(inner, 'run')).toEqual({
                c: 'Shared', d: 'Outer.Inner', innerOnly: 'Outer.Inner', outerOnly: 'Outer', both: undefined, unknown: undefined, e: 'Hidden'
            });
            expect(callsOf(sub, 'run')).toEqual({ f: undefined, outerOnly: undefined });
        });
        it('should report calls in property accessors', () => {
            const { classes: [ { properties: [ property ] } ] } = parse(`
                class MyClass {
                    Foo prop {
                        get { return later.load(); }
                        private set { value.check(); }
                    }
                    Loader later;
                }
            `);
            expect(property.getter!.calls).toMatchObject([ { name: 'load', receiverType: { name: 'Loader' } } ]);
            expect(property.setter!.calls).toMatchObject([ { name: 'check', receiverType: { name: 'Foo' } } ]);
        });
    });

    describe('initializers', () => {
        it('should report usages in initial values of fields', () => {
            const { classes: [ myClass ] } = parse([
                'class MyClass {',
                '  static Foo foo = Helper.load(later.get(1));',
                '  Account a = [SELECT Id FROM Account], b = make(), c;',
                '  Loader later;',
                '}'
            ].join('\n'));
            const [ foo, accounts, later ] = myClass.fields;
            expect(foo.initializer).toMatchObject({
                refs: [ { name: 'Helper' } ],
                calls: [
                    { name: 'load', receiverType: { name: 'Helper' }, argumentCount: 1 },
                    { name: 'get', receiverType: { name: 'Loader' }, argumentCount: 1 }
                ],
                sourceRange: { start: { line: 2, column: 20 }, stop: { line: 2, column: 45 } }
            });
            expect(accounts.initializer).toMatchObject({
                calls: [ { name: 'make', receiverType: { name: 'MyClass' } } ],
                queries: [ { objects: [ 'Account' ] } ]
            });
            expect(later.initializer).toBeUndefined();
        });
        it('should report static and instance initializer blocks', () => {
            const { classes: [ myClass ] } = parse(`
                class MyClass {
                    static { Helper h = new Helper(); h.run(); { insert new Account(); } }
                    { later.load(); }
                    Loader later;
                }
            `);
            expect(myClass.initializers).toMatchObject([
                {
                    isStatic: true,
                    localVariables: [ { name: 'h', type: { name: 'Helper' } } ],
                    calls: [ { name: 'run', receiverType: { name: 'Helper' } } ],
                    dmlOperations: [ { operation: 'insert', objectType: { name: 'Account' } } ],
                    sourceRange: { start: { line: 3, column: 21 }, stop: { line: 3, column: 91 } }
                },
                { isStatic: false, calls: [ { name: 'load', receiverType: { name: 'Loader' } } ] }
            ]);
            expect(myClass.methods).toEqual([]);
        });
    });

    describe('queries', () => {
        it('should report the queried objects', () => {
            const { queries, calls } = parseMethod(`
                List<Account> a = [
                    SELECT Id, (SELECT Id FROM Contacts) FROM Account
                    WHERE Id IN (SELECT AccountId FROM Opportunity) AND Name = :names.get(0)
                ];
                for (Lead l : [select Id from Lead l, l.Tasks t]) { }
            `, { parameters: 'List<String> names' });
            expect(queries).toMatchObject([ { objects: [ 'Account', 'Opportunity' ] }, { objects: [ 'Lead' ] } ]);
            expect(queries[0].sourceRange.start.line).toBe(5);
            expect(calls).toMatchObject([ { name: 'get', receiverType: { name: 'List' } } ]);
        });
        it('should report queries in bound expressions separately', () => {
            const { queries } = parseMethod('x = [SELECT Id FROM Account WHERE Id = :[SELECT AccountId FROM Contact].AccountId];');
            expect(queries.map(query => query.objects)).toEqual([ [ 'Account' ], [ 'Contact' ] ]);
        });
    });

    describe('dmlOperations', () => {
        it('should report the operation and object type', () => {
            const { dmlOperations } = parseMethod(`
                insert acc;
                update as user accs;
                upsert new List<Contact>{ c } External__c;
                delete [SELECT Id FROM Lead];
                undelete accs[0];
                merge acc dup;
                Database.insert(accs, false);
                database.deleteAsync(acc);
            `, { parameters: 'Account acc, Account[] accs, Account dup' });
            expect(dmlOperations.map(dml => [ dml.operation, dml.objectType?.name ])).toEqual([
                [ 'insert', 'Account' ], [ 'update', 'Account' ], [ 'upsert', 'Contact' ], [ 'delete', 'Lead' ],
                [ 'undelete', 'Account' ], [ 'merge', 'Account' ], [ 'insert', 'Account' ], [ 'delete', 'Account' ]
            ]);
        });
        it('should recognize Database calls with white space and comments in the receiver', () => {
            const { calls, dmlOperations } = parseMethod(
                'System . Database.insert(accs); System /* comment */ . Database.update(accs);',
                { parameters: 'List<Account> accs' }
            );
            expect(dmlOperations.map(dml => [ dml.operation, dml.objectType?.name ])).toEqual([ [ 'insert', 'Account' ], [ 'update', 'Account' ] ]);
            expect(calls.map(call => call.receiver)).toEqual([ 'System . Database', 'System /* comment */ . Database' ]);
        });
        it('should only treat List and Set of the System namespace as collections', () => {
            const { calls, dmlOperations } = parseMethod(
                'update records; update created; update others; records[0].addError(message); others[0].addError(message);',
                {
                    parameters: 'System.List<Account> records, Other.List<Account> others, String message',
                    members: 'system.list<Contact> created = new System.List<Contact>();'
                }
            );
            expect(dmlOperations.map(dml => dml.objectType?.name)).toEqual([ 'Account', 'Contact', undefined ]);
            expect(calls.map(call => call.receiverType?.name)).toEqual([ 'Account', undefined ]);
        });
        it('should leave the object type undefined when it is not known', () => {
            const { dmlOperations } = parseMethod(
                'insert records; update one; delete load(); update byId.values(); Database.delete(ids); wrapper.insert(one);',
                { parameters: 'List<SObject> records, SObject one, Map<Id, Account> byId, Set<Id> ids, Wrapper wrapper' }
            );
            expect(dmlOperations.map(dml => [ dml.operation, dml.objectType ])).toEqual([
                [ 'insert', undefined ], [ 'update', undefined ], [ 'delete', undefined ], [ 'update', undefined ], [ 'delete', undefined ]
            ]);
        });
    });

    describe('annotations and modifiers', () => {
        it('should parse annotations with arguments', () => {
            const { classes: [ myClass ] } = parse(`
                @IsTest(SeeAllData=true) @SuppressWarnings('PMD.A, PMD.B')
                class MyClass {
                    @InvocableMethod(label='My label' description = 'Text') public Static void run() { }
                    @TestVisible private String field;
                    @AuraEnabled public String prop { get; private set; }
                }
            `);
            expect(myClass.isTest).toBe(true);
            expect(myClass.annotations).toEqual([
                { name: 'IsTest', arguments: [ { name: 'SeeAllData', value: 'true' } ] },
                { name: 'SuppressWarnings', arguments: [ { value: 'PMD.A, PMD.B' } ] }
            ]);
            expect(myClass.methods[0]).toMatchObject({
                annotations: [ { name: 'InvocableMethod', arguments: [ { name: 'label', value: 'My label' }, { name: 'description', value: 'Text' } ] } ],
                decorators: [ 'InvocableMethod' ],
                modifiers: [ 'static' ]
            });
            expect(myClass.fields[0].annotations).toEqual([ { name: 'TestVisible', arguments: [] } ]);
            expect(myClass.properties[0].annotations).toEqual([ { name: 'AuraEnabled', arguments: [] } ]);
        });
        it('should not add modifiers and fields of members to the class', () => {
            const { classes: [ outer, inner ] } = parse(`
                public abstract with sharing class Outer {
                    private static final String field;
                    public String prop { get; protected set; }
                    /** Inner doc */
                    @JsonAccess(serializable='always')
                    private virtual without sharing class Inner { global String innerField; }
                }
            `);
            expect(outer).toMatchObject({ access: 'public', sharing: 'with', isAbstract: true, modifiers: [ 'abstract' ], annotations: [] });
            expect(outer.fields.map(field => field.name)).toEqual([ 'field' ]);
            expect(outer.properties[0].access).toBe('public');
            expect(inner).toMatchObject({
                name: 'Outer.Inner', access: 'private', sharing: 'without', isVirtual: true, modifiers: [ 'virtual' ],
                annotations: [ { name: 'JsonAccess' } ], docComment: 'Inner doc'
            });
            expect(outer.nested[0]).toMatchObject({ name: 'Inner', access: 'private' });
        });
        it('should set the source range of fields', () => {
            const { classes: [ myClass ] } = parse('class MyClass {\n  private String a, b;\n}');
            expect(myClass.fields[0]).toMatchObject({
                name: [ 'a', 'b' ],
                sourceRange: { start: { line: 2, column: 3 }, stop: { line: 2, column: 23 } }
            });
        });
    });

    describe('docComment', () => {
        it('should only read ApexDoc directly before a declaration', () => {
            const { classes: [ myClass ] } = parse(`
                /**
                 * First line
                 *   indented
                 *
                 * @author Someone
                 */
                public class MyClass {
                    /** Field doc */
                    String field;
                    /* Not a doc comment */
                    void noDoc() { /** Inside the body */ }
                    // Not a doc comment
                    MyClass() { }
                    /** Method doc */
                    // Remark
                    @Future
                    static void withDoc() { }
                    /** */
                    String prop { get; }
                }
            `);
            expect(myClass.docComment).toBe('First line\n  indented\n\n@author Someone');
            expect(myClass.fields[0].docComment).toBe('Field doc');
            expect(myClass.methods.map(method => method.docComment)).toEqual([ undefined, 'Method doc' ]);
            expect(myClass.constructors[0].docComment).toBeUndefined();
            expect(myClass.properties[0].docComment).toBeUndefined();
        });
    });

    describe('syntaxErrors', () => {
        beforeEach(() => {
            jest.spyOn(console, 'error').mockImplementation();
        });

        afterEach(() => {
            jest.restoreAllMocks();
        });

        it('should report syntax errors with their location', () => {
            const parser = new Parser('class MyClass {\n  void run( { }\n}');
            const { syntaxErrors } = parser.getCodeStructure();
            expect(syntaxErrors[0]).toMatchObject({ line: 2, column: 13, message: expect.any(String) });
            expect(parser.getCodeStructure().syntaxErrors).toEqual(syntaxErrors);
        });
        it.each([
            'class',
            'class A { void m( }',
            'class A { void m() { try { } catch ( } }',
            'class A { A(',
            'interface I { void',
            'enum E {',
            'trigger T on',
            'trigger T on Account (before) { a.'
        ])('should not throw on incomplete source: %s', code => {
            expect(new Parser(code).getCodeStructure().syntaxErrors).not.toEqual([]);
        });
    });
});
