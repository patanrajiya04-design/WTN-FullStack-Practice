// "export {}" makes this file a MODULE, so its names (Student, average...) stay private to the file.
export {};

// Exercise 5: interfaces

// An interface describes the SHAPE of an object. It exists only at compile time.
interface IStudent {
  id: number;
  name: string;
  department: string;
  email?: string;                       // optional property
  readonly joinedYear: number;
}

// An interface can describe behaviour that a class must provide
interface Gradable {
  average(): number;
  grade(): string;
}
interface Printable {
  print(): void;
}

// A class can implement several interfaces
class CollegeStudent implements IStudent, Gradable, Printable {
  constructor(
    public id: number,
    public name: string,
    public department: string,
    public readonly joinedYear: number,
    private marks: number[],
  ) {}
  average(): number { return this.marks.reduce((s, m) => s + m, 0) / this.marks.length; }
  grade(): string {
    const a = this.average();
    return a >= 90 ? "A+" : a >= 75 ? "A" : a >= 60 ? "B" : a >= 40 ? "C" : "F";
  }
  print(): void { console.log(`${this.name}: average ${this.average().toFixed(1)}, grade ${this.grade()}`); }
}

// A plain object can also satisfy an interface
const ravi: IStudent = { id: 2, name: "Ravi Kumar", department: "ECE", joinedYear: 2024 };
console.log("plain object:", ravi);

// A function can accept anything that has the right shape
function showStudent(s: IStudent): string {
  return `${s.id} - ${s.name} (${s.department}), joined ${s.joinedYear}${s.email ? ", " + s.email : ""}`;
}
console.log(showStudent(ravi));

const rajiya = new CollegeStudent(1, "Rajiya Patan", "CSE", 2023, [95, 90, 91]);
console.log(showStudent(rajiya));        // a class instance has the IStudent shape too
rajiya.print();

// Using the interface as a type for a list: any Gradable works
const gradables: Gradable[] = [rajiya, new CollegeStudent(3, "Sneha Reddy", "CSE", 2023, [70, 80, 75])];
for (const g of gradables) console.log("grade:", g.grade());

// Interfaces can extend each other, and a type alias can name a union
interface IScholarship extends IStudent { amount: number }
type Result = "Pass" | "Fail";
const sch: IScholarship = { id: 4, name: "Aisha Khan", department: "IT", joinedYear: 2025, amount: 25000 };
const r: Result = sch.amount > 0 ? "Pass" : "Fail";
console.log(`${sch.name} gets a scholarship of ${sch.amount} (${r})`);
// ravi.joinedYear = 2000;   // ERROR: 'joinedYear' is a read-only property
