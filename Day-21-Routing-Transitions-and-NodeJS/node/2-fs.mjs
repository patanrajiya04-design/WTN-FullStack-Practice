// FILE SYSTEM: read and write files with the built-in "fs" module.
import { writeFile, appendFile, readFile, unlink } from "node:fs/promises";

const file = new URL("./report.txt", import.meta.url);
await writeFile(file, "Student report\n");                       // create / overwrite
await appendFile(file, "Rajiya Patan - 92\n");                   // add at the end
await appendFile(file, "Ravi Kumar - 71\n");
const text = await readFile(file, "utf8");                        // read it back
console.log("--- content of report.txt ---");
console.log(text);
console.log("number of lines:", text.trim().split("\n").length);
await unlink(file);                                               // delete it again
console.log("report.txt deleted");
