import path from "path";
import fsp from "fs/promises";

// Ensures a directory exists (idempotent) and creates if not exists
export async function ensureDir(dirPath) {
    const absoluteDirPath = path.resolve(dirPath);
    await fsp.mkdir(absoluteDirPath, { recursive: true });
}