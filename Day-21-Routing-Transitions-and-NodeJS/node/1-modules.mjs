// MODULES: our own file, built-in modules ("node:" prefix) and npm packages are all used with import.
import grade, { total, average } from "./mathTools.mjs";
import path from "node:path";
import os from "node:os";

const marks = [92, 71, 85];
console.log("total   :", total(marks));
console.log("average :", average(marks).toFixed(2));
console.log("grade   :", grade(average(marks)));
console.log("file name of this script:", path.basename(import.meta.filename));
console.log("extension               :", path.extname(import.meta.filename));
console.log("operating system        :", os.platform());
