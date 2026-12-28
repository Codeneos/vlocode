import 'jest';
import { MetadataDetector } from '../metadataDetector';

describe('MetadataDetector', () => {
    const detector = new MetadataDetector();

    it.each([
        '/project/src/classes/MyClass.cls',
        '/project/src/classes/MyClass.cls-meta.xml',
        '/project/src/objects/Account.object',
        '/project/src/package.xml',
        '/project/data360/calculatedInsights/Total.json',
        '/project/data360/dataModelObjects/Customer.json',
        'C:\\project\\data360\\dataModelObjects\\Customer.json'
    ])('should detect %s as metadata', file => {
        expect(detector.isMetadataFile(file)).toBe(true);
    });

    it.each([
        '/project/package.json',
        '/project/datapacks/OmniScript/My_Script/My_Script_DataPack.json',
        '/project/notes.txt'
    ])('should not detect %s as metadata', file => {
        expect(detector.isMetadataFile(file)).toBe(false);
    });
});
