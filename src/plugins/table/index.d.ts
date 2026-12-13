import type {} from './locale/keys.js'
/**
 * Create the immutable Table v2 definition with stable row and cell identities.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{withHeadings:boolean,rows:Array<{id:string,cells:Array<{id:string,text:string}>}>}>}
 */
export function createTablePlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    withHeadings: boolean;
    rows: Array<{
        id: string;
        cells: Array<{
            id: string;
            text: string;
        }>;
    }>;
}>;
