// "export {}" makes this file a MODULE, so its names (Student, average...) stay private to the file.
export {};

// Exercise 2: variables, data types, arrays, functions, loops and conditions

// ---- Variables: const cannot change, let can ----
const college: string = "Wipro TalentNext Practice College";
let year: number = 2026;
year = year + 1;
console.log(`College: ${college}, year: ${year}`);

// ---- Data types ----
const studentName: string = "Rajiya Patan";
const marks: number = 92.5;
const isPassed: boolean = marks >= 40;
const nothing: null = null;
let notSet: undefined;
let anything: any = "any turns the type checking OFF";
let safe: unknown = 42;                       // unknown is the safe version of any
const pair: [string, number] = ["Rajiya", 92]; // tuple: fixed length, fixed types
enum Department { CSE, ECE, IT }              // enum: named constants (0, 1, 2)
let id: number | string = 101;                // union: number OR string
id = "S-101";
console.log("types:", typeof studentName, typeof marks, typeof isPassed, nothing, notSet, typeof anything);
console.log("tuple:", pair, "| enum:", Department.IT, Department[1], "| union:", id);
if (typeof safe === "number") console.log("unknown narrowed to number:", safe + 1);

// ---- Arrays ----
const names: string[] = ["Rajiya", "Ravi", "Sneha"];
const scores: Array<number> = [92, 71, 85];
names.push("Aisha");
console.log("names:", names, "| length:", names.length, "| first:", names[0]);
const doubled = scores.map((s) => s * 2);
const high = scores.filter((s) => s >= 80);
const total = scores.reduce((sum, s) => sum + s, 0);
console.log("map:", doubled, "| filter:", high, "| reduce (total):", total);

// ---- Functions ----
function add(a: number, b: number): number { return a + b; }
const average = (list: number[]): number => list.reduce((s, n) => s + n, 0) / list.length;
function greet(name: string, greeting: string = "Hello", title?: string): string {
  return `${greeting}, ${title ? title + " " : ""}${name}!`;
}
function sumAll(...numbers: number[]): number { return numbers.reduce((s, n) => s + n, 0); }
console.log(add(2, 3), "|", average(scores).toFixed(2), "|", greet("Rajiya"), "|", greet("Anand", "Welcome", "Dr."), "|", sumAll(1, 2, 3, 4));

// ---- Loops ----
for (let i = 1; i <= 3; i++) console.log("for loop, i =", i);
for (const n of names) console.log("for...of:", n);
names.forEach((n, index) => console.log("forEach:", index, n));
let countdown = 3;
while (countdown > 0) { console.log("while:", countdown); countdown--; }

// ---- Conditions ----
function grade(score: number): string {
  if (score >= 90) return "A+";
  else if (score >= 75) return "A";
  else if (score >= 60) return "B";
  else if (score >= 40) return "C";
  return "F";
}
for (const s of [95, 80, 65, 45, 20]) {
  const result = s >= 40 ? "Pass" : "Fail";            // ternary
  console.log(`score ${s}: grade ${grade(s)}, ${result}`);
}
const day: number = 3;
switch (day) {
  case 1: console.log("Monday"); break;
  case 3: console.log("Wednesday"); break;
  default: console.log("Another day");
}
