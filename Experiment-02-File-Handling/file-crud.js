import { writeFile, readFile, appendFile, unlink, access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "notes.txt");

async function runFileCrud() {
  try {
    await writeFile(filePath, "FSD Workshop-I\n", { encoding: "utf8" });
    console.log("File created.");

    const originalContent = await readFile(filePath, "utf8");
    console.log("Original content:");
    process.stdout.write(originalContent);

    await appendFile(filePath, "Learning Node.js file system module.\n", "utf8");
    const updatedContent = await readFile(filePath, "utf8");
    console.log("\nUpdated content:");
    process.stdout.write(updatedContent);

    await unlink(filePath);
    console.log("\nFile deleted.");

    try {
      await access(filePath, constants.F_OK);
      console.log("Verification: notes.txt still exists.");
    } catch (error) {
      if (error.code === "ENOENT") {
        console.log("Verification: notes.txt is no longer present after the program completes.");
      } else {
        throw error;
      }
    }
  } catch (error) {
    console.error("File operation failed:", error.message);
    process.exitCode = 1;
  }
}

runFileCrud();
