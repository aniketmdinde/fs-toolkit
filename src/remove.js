import path from "path";
import fsp from "fs/promises";
import { exists } from "./exists.js";

export async function remove(filePath) {
    const absolutePath = path.resolve(filePath);

    await fsp.rm(
        absolutePath, 
        {
            recursive: true,
            force: true // throws no error even if path does not exist
        }
    );
}