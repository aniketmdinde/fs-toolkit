# @aniketmdinde/fs-toolkit

This is a learning project where I created a package which can be used for managing files (not published since for learning purposes).

This is one of the projects which will help me creating a bigger project (my first npm package).

Since I am a learner and I have no prior knowledge of creating packages, I focused on learning through documentation having ChatGPT as a mentor. 

Note:
>None of the code written is produced or copied from ChatGPT, it was just used to create a roadmap of the entire project by creating milestones defining what to achieve and evaluate my code which I have written giving me feedback on improving my code.

## Features
The following are the features:
- [Check if file exists](#fileExists)
- [Ensure directory exists](#dirExists)
- [Write a file](#writeFile)
- [Remove a file or directory](#remove)


1. <a name="fileExists"></a>Check if file exists
    ```
    import { exists } from "./exists.js";

    const res = await exists(filePath)
    console.log(res)
    ```
    Returns `true` if file exists \
    Return `false` if file does not exist

2. <a name="dirExists"></a>Ensure directory exists
    ```
    import { ensureDir } from "./ensureDir.js";

    await ensureDir(dirPath)
    ```
    Creates directory if does not exists \
    If directory already exists, does not do anything

3. <a name="writeFile"></a>Write a file
    ```
    import { writeFileSafe } from "./writeFileSafe.js";

    await writeFileSafe(filePath, content);
    await writeFileSafe(filePath, content, {overwrite: true});
    ```
    Create and write content to file if does not exists \
    If file already exists, throws an error to use flag inorder to overwrite \
    If mentioned overwrite flag, then overwrites the existing file

4. <a name="remove"></a>Remove a file or directory
    ```
    import { writeFileSafe } from "./writeFileSafe.js";

    await remove(path)
    ```
    Deletes a file or directory recursively \
    If the given path does not exist, does not throw error and exit silently

## My learnings
This project helped me to learn core library features of `Node.js`.

The following are my learnings:
- path module
- fs module
- race condition while writing a file
- new way of writing minimal code for option argument
- Identifying error by error code and handling accordingly
- How to write production ready minimal code