# Experiment 2 – File CRUD Operations Using the Node.js fs Module

**Aim:** Perform asynchronous create, read, append/update and delete operations on a text file using Node.js file-system functions.

## Requirements

Node.js LTS. This experiment uses the built-in `node:fs/promises` module and needs no external packages.

## Steps to run

```bash
cd Experiment-02-File-Handling
npm start
```

The program creates `notes.txt` in this experiment folder, reads it, appends a second line, reads the updated content, deletes the file and verifies that it no longer exists.

## Expected result

The terminal displays `File created`, the original `FSD Workshop-I` content, the appended `Learning Node.js file system module.` line, `File deleted` and a verification message that the file is absent. Errors are caught and reported.

The file is intentionally removed at the end. To inspect it manually, temporarily comment out the `unlink()` call. Capture the actual terminal output as `output/Experiment-02.png`.
