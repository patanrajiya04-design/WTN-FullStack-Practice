// "export {}" makes this file a MODULE, so its names (Student, average...) stay private to the file.
export {};

// Exercise 3: a Student class with properties, a constructor and methods

class Student {
  // properties (with access modifiers)
  readonly id: number;                 // readonly: can be set once, in the constructor
  name: string;
  department: string;
  private marks: number[];             // private: only code inside the class can touch it

  // constructor: runs when we write "new Student(...)"
  constructor(id: number, name: string, department: string, marks: number[] = []) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.marks = marks;
  }

  // methods
  addMarks(mark: number): void {
    if (mark < 0 || mark > 100) throw new Error(`Invalid mark: ${mark}`);
    this.marks.push(mark);
  }
  total(): number { return this.marks.reduce((s, m) => s + m, 0); }
  average(): number { return this.marks.length ? this.total() / this.marks.length : 0; }
  result(): "Pass" | "Fail" { return this.average() >= 40 ? "Pass" : "Fail"; }
  describe(): string {
    return `#${this.id} ${this.name} (${this.department}) - average ${this.average().toFixed(2)} - ${this.result()}`;
  }
}

const rajiya = new Student(1, "Rajiya Patan", "CSE");
rajiya.addMarks(95);
rajiya.addMarks(90);
rajiya.addMarks(91);
console.log(rajiya.describe());
console.log("total:", rajiya.total());

try {
  rajiya.addMarks(150);                // our own validation
} catch (e) {
  console.log("error caught:", (e as Error).message);
}
// rajiya.marks = [];        // ERROR at compile time: 'marks' is private
// rajiya.id = 5;            // ERROR at compile time: 'id' is a read-only property
