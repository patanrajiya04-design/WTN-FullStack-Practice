// "export {}" makes this file a MODULE, so its names (Student, average...) stay private to the file.
export {};

// Exercise 4: inheritance. Student and Faculty are kinds of Person.

abstract class Person {
  constructor(public id: number, public name: string, protected email: string) {}   // "public id" declares and sets the property in one go
  abstract role(): string;                                     // every child MUST implement this
  describe(): string { return `${this.role()} #${this.id}: ${this.name}`; }
  contact(): string { return this.email; }
}

class Student extends Person {
  constructor(id: number, name: string, email: string, public department: string, private marks: number) {
    super(id, name, email);                                    // call the parent constructor first
  }
  role(): string { return "Student"; }
  override describe(): string {                                // override: replace the parent's method
    return `${super.describe()} | ${this.department} | marks ${this.marks}`;   // super.describe() calls the parent's version
  }
}

class Faculty extends Person {
  constructor(id: number, name: string, email: string, public subject: string) {
    super(id, name, email);
  }
  role(): string { return "Faculty"; }
}

class ResearchScholar extends Student {                         // a child of a child: multi-level inheritance
  constructor(id: number, name: string, email: string, department: string, marks: number, public topic: string) {
    super(id, name, email, department, marks);
  }
  override role(): string { return "Research Scholar"; }
}

const people: Person[] = [
  new Student(1, "Rajiya Patan", "rajiya@example.com", "CSE", 92),
  new Faculty(101, "Dr. Anand", "anand@example.com", "Java"),
  new ResearchScholar(2, "Ravi Kumar", "ravi@example.com", "ECE", 88, "Edge computing"),
];

for (const p of people) {
  console.log(p.describe());                                   // polymorphism: the same call, different results
}
console.log("instanceof checks:", people[0] instanceof Student, people[0] instanceof Faculty, people[2] instanceof Student);
console.log("contact of a faculty:", people[1].contact());
// new Person(1, "x", "y");   // ERROR: cannot create an instance of an abstract class
