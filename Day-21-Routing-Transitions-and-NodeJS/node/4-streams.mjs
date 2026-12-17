// STREAMS: process data piece by piece instead of loading a whole file into memory.
import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { readFile, unlink } from "node:fs/promises";

const upperCase = new Transform({
  transform(chunk, encoding, callback) { callback(null, chunk.toString().toUpperCase()); },
});
const output = new URL("./students-upper.txt", import.meta.url);

// read students.json  ->  turn to upper case  ->  write students-upper.txt
await pipeline(createReadStream(new URL("./students.json", import.meta.url)), upperCase, createWriteStream(output));

const result = await readFile(output, "utf8");
console.log("first 3 lines of the transformed file:");
console.log(result.split("\n").slice(0, 3).join("\n"));
await unlink(output);
