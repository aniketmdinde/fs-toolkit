import path from "path";
import fs from "fs"
import fsp from "fs/promises";

// checks if file or directory exists
export async function exists(filePath) {
    const absoluteFilePath = path.resolve(filePath);
    
    try {
        // access allows us to check if file exists by accessing it
        await fsp.access(absoluteFilePath, fs.constants.F_OK);
        return true;
    } catch (error) {
        // checking if error is due to file does not exists
        if(error.code === "ENOENT") {
            return false;
        }

        // if there is some other error except file does not exists
        throw error;
    }
}