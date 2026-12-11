export declare const DEFAULT_BUILDCACHE_TAG = "v0.33.2";
export declare function downloadLatest(): Promise<string>;
export declare function install(sourcePath: string): Promise<void>;
declare function run(): Promise<void>;
export default run;
