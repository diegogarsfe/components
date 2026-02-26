export interface ComponentMeta {
    name: string;
    folderName: string;
    fileName: string;
    scssFileName: string;
    description: string;
    category: string;
    dependencies: string[];
    propsInterface: string;
    usage: string;
}
export declare const COMPONENT_METADATA: ComponentMeta[];
