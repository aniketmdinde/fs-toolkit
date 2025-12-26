import path from "path";
import fsp from "fs/promises";
import { exists } from "./exists.js";
import { ensureDir } from "./ensureDir.js";

export async function writeFileSafe(filePath, content, {overwrite = false} = {}) {
    const absoluteFilePath = path.resolve(filePath);

    if(!overwrite && await exists(absoluteFilePath)) {
        throw new Error(
            `File already exists: ${absoluteFilePath}. Use { overwrite: true } to overwrite.`
          );
    }

    await ensureDir(path.dirname(absoluteFilePath));
    await fsp.writeFile(
        absoluteFilePath,
        content,
        overwrite ? undefined : { flag: "wx" } // race condition
    );
}


/*
    What writeFileSafe(filePath, content, {overwrite = false} = {}) means?
    
    its same as the code given below

    function writeFileSafe(filePath, content, options) {
        if (options === undefined) {
            options = {};
        }

        let overwrite;
        if (options.overwrite === undefined) {
            overwrite = false;
        } else {
            overwrite = options.overwrite;
        }
    }

    OR

    function writeFileSafe(filePath, content, options = {}) {
        const overwrite = options.overwrite ?? false;
    }

*/


/* 
    Race condition handling by
    await fsp.writeFile(
        absoluteFilePath,
        content,
        overwrite ? undefined : { flag: "wx" } // race condition
    );


    suppose there are two CLIs running parallely
    CLI-1 executes writeFile and before being created
    CLI-2 executes writeFile but by that time CLI-1 has created the file

    According to our behaviour, it should throw an error since file already exists
    but it wont throw an error but overwrites the file

    To avoid this we use "wx" i.e. write or fail if file exists

    CLI-1: writeFile(..., { flag: "wx" }) → succeeds
    CLI-2: writeFile(..., { flag: "wx" }) → EEXIST error

    overwrite ? undefined : { flag: "wx" }
    here if we have overwrite = true pass undefined since we need to actually rewrite the file
    But if overwrite = false pass the flag to avoid race condition of parallel writes
*/

/*
    MINIMAL CODE (advanced):
    export async function writeFileSafe(filePath, content, {overwrite = false} = {}) {
        const absoluteFilePath = path.resolve(filePath);
        await ensureDir(path.dirname(absoluteFilePath));

        try {
            await fsp.writeFile(
                absoluteFilePath,
                content,
                overwrite ? undefined : { flag: "wx" } // race condition
            );
        } catch (error) {
            if(error.code === "EEXIST") {
                throw new Error(
                    `File already exists: ${absoluteFilePath}. Use { overwrite: true } to overwrite.`
                );
            }

            throw error;
        }
    }

*/