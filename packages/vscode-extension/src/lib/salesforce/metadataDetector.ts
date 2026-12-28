
import { FileFilterFunction, FileFilterInfo } from '../../lib/workspaceContextDetector';
import { container, injectable } from '@vlocode/core';
import { fileSuffix, directoryName, fileName } from '@vlocode/util';
import { MetadataRegistry } from '@vlocode/salesforce';

@injectable.singleton()
export class MetadataDetector {
    public isMetadataFile(file: FileFilterInfo | string) {
        if (typeof file === 'string') {
            return this.isMetadataFile({ fullName: file, folderName: directoryName(file), name: fileName(file), siblings: new Array<any>() } as FileFilterInfo);
        }
        if (file.name.endsWith('-meta.xml')) {
            return true;
        }
        if (this.hasMetadataSuffix(file)) {
            return true;
        }
        return file.siblings.some(f => {
            if (f.name.endsWith('-meta.xml')) {
                return true;
            }
            return false;
        });
    }

    private hasMetadataSuffix(file: FileFilterInfo) {
        const suffix = fileSuffix(file.name);
        if (suffix.toLowerCase() === 'xml') {
            // Includes manifests such as package.xml, which are not in the directory of a metadata type
            return MetadataRegistry.isMetadataSuffix(suffix);
        }
        return !!MetadataRegistry.getMetadataTypeByFile(file.fullName, suffix);
    }

    public static filter(): FileFilterFunction {
        const detector = container.get(MetadataDetector);
        return detector.isMetadataFile.bind(detector);
    }
}