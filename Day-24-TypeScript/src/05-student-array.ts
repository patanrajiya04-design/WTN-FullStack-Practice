// "export {}" makes this file a MODULE, so its names (Student, average...) stay private to the file.
export {};

// Exercise 6: an array of Student objects, displayed in several ways

interface IStudent {
  id: number;
  name: string;
  department: string;
  marks: number;
}

class Student implements IStudent {
  constructor(public id: number, public name: string, public department: string, public marks: number) {}
  get result(): string { return this.marks >= 40 ? "Pass" : "Fail"; }   // a getter looks like a property
  toString(): string { return `${this.id}. ${this.name} (${this.department}) - ${this.marks} - ${this.result}`; }
}

const students: Student[] = [
  new Student(1, "Rajiya Patan", "CSE", 92),
  new Student(2, "Ravi Kumar", "ECE", 71),
  new Student(3, "Sneha Reddy", "CSE", 85),
  new Student(4, "Aisha Khan", "IT", 64),
  new Student(5, "Kiran Rao", "MECH", 38),
];

console.log("--- all students (for...of) ---");
for (const s of students) console.log(s.toString());

console.log("\n--- as a table ---");
console.table(students.map((s) => ({ id: s.id, name: s.name, department: s.department, marks: s.marks, result: s.result })));

console.log("\n--- CSE students (filter) ---");
console.log(students.filter((s) => s.department === "CSE").map((s) => s.name));

console.log("\n--- topper (reduce) ---");
const topper = students.reduce((best, s) => (s.marks > best.marks ? s : best));
console.log(`${topper.name} with ${topper.marks}`);

console.log("\n--- sorted by marks, highest first ---");
console.log([...students].sort((a, b) => b.marks - a.marks).map((s) => `${s.name}:${s.marks}`).join(", "));

console.log("\n--- average and failed students ---");
const average = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
console.log("class average:", average.toFixed(1), "| failed:", students.filter((s) => s.result === "Fail").map((s) => s.name));

console.log("\n--- count per department (Record) ---");
const perDepartment: Record<string, number> = {};
for (const s of students) perDepartment[s.department] = (perDepartment[s.department] ?? 0) + 1;
console.log(perDepartment);
