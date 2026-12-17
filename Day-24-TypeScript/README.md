<p align="center"><img src="docs/banner.svg" alt="Day 24 - TypeScript Fundamentals" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Programs-5%20run%20OK-brightgreen?style=flat-square" alt="Programs">
</p>

# Day 24 · TypeScript Fundamentals

**TypeScript is JavaScript with types. The compiler finds mistakes before the program runs. Angular is written in TypeScript, so we learn it before starting Angular.** Five small programs cover every exercise; all of them were compiled and run, and the output shown is real.

## Table of contents
1. [Lab exercises covered](#lab-exercises-covered)
2. [How to run it (step by step)](#how-to-run-it-step-by-step)
3. [Exercise 2: variables, types, arrays, functions, loops, conditions](#exercise-2-basics)
4. [Exercise 3: the Student class](#exercise-3-the-student-class)
5. [Exercise 4: inheritance](#exercise-4-inheritance)
6. [Exercise 5: interfaces](#exercise-5-interfaces)
7. [Exercise 6: array of Student objects](#exercise-6-array-of-student-objects)
8. [What the compiler catches](#what-the-compiler-catches)
9. [Questions your teacher may ask](#questions-your-teacher-may-ask)

## Lab exercises covered

| Exercise | Requirement | File |
|---|---|---|
| 1 | Install TypeScript | [run guide](#how-to-run-it-step-by-step) |
| 2 | Variables, data types, arrays, functions, loops, conditions | [`src/01-basics.ts`](src/01-basics.ts) |
| 3 | Student class with properties, constructor, methods | [`src/02-student-class.ts`](src/02-student-class.ts) |
| 4 | Inheritance | [`src/03-inheritance.ts`](src/03-inheritance.ts) |
| 5 | Interfaces | [`src/04-interfaces.ts`](src/04-interfaces.ts) |
| 6 | Array of Student objects, display the details | [`src/05-student-array.ts`](src/05-student-array.ts) |

## How to run it (step by step)

### 1. Install the tools (one time)
1. **Node.js** LTS, version **22.12 or newer**, from <https://nodejs.org> (it includes npm).
2. Check: `node -v` and `npm -v`.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-24-TypeScript
```

### 3. Install TypeScript (Exercise 1)
```bash
npm install
npx tsc -v
```
This installs TypeScript **inside the project** (version 5.9.3), so nothing has to be installed on the whole computer. Expected: `Version 5.9.3`. If you want it globally as the lab says, you can also run `npm install -g typescript` and then `tsc -v`.

### 4. Compile and run
A browser cannot run `.ts` files, and neither can Node.js. The compiler `tsc` first turns the `.ts` files in `src/` into JavaScript in `dist/`, then Node runs them:
```bash
npm run all          # all five programs one after the other
npm run basics       # or one program: basics, student, inheritance, interfaces, students
```
(`npm run all` compiles first. The settings are in `tsconfig.json`.)

> **Why does every file start with `export {}`?** A TypeScript file without `import` or `export` is a *script* and all scripts share one global space, so two files that both declare `class Student` clash with "Duplicate identifier". `export {}` makes the file a *module* with its own private names. (We found this while running the programs.)

## Exercise 2: basics

[`src/01-basics.ts`](src/01-basics.ts). Real output:
```text
College: Wipro TalentNext Practice College, year: 2027
types: string number boolean null undefined string
tuple: [ 'Rajiya', 92 ] | enum: 2 ECE | union: S-101
unknown narrowed to number: 43
names: [ 'Rajiya', 'Ravi', 'Sneha', 'Aisha' ] | length: 4 | first: Rajiya
map: [ 184, 142, 170 ] | filter: [ 92, 85 ] | reduce (total): 248
5 | 82.67 | Hello, Rajiya! | Welcome, Dr. Anand! | 10
for loop, i = 1
for loop, i = 2
for loop, i = 3
for...of: Rajiya
for...of: Ravi
for...of: Sneha
for...of: Aisha
forEach: 0 Rajiya
forEach: 1 Ravi
forEach: 2 Sneha
forEach: 3 Aisha
while: 3
while: 2
while: 1
score 95: grade A+, Pass
score 80: grade A, Pass
score 65: grade B, Pass
score 45: grade C, Pass
score 20: grade F, Fail
Wednesday
```
What it shows: `const` (cannot change) and `let`; the types `string`, `number`, `boolean`, `null`, `undefined`, `any`, `unknown`, tuple, enum and union; arrays with `push`, `map`, `filter`, `reduce`; functions with default, optional and rest parameters, and arrow functions; `for`, `for...of`, `forEach`, `while`; `if/else`, ternary and `switch`.

## Exercise 3: the Student class

[`src/02-student-class.ts`](src/02-student-class.ts). Real output:
```text
#1 Rajiya Patan (CSE) - average 92.00 - Pass
total: 276
error caught: Invalid mark: 150
```
* **Properties:** `id` (`readonly`), `name`, `department`, and `marks` (`private`).
* **Constructor:** runs on `new Student(...)` and sets the properties.
* **Methods:** `addMarks`, `total`, `average`, `result`, `describe`.
* **Access modifiers:** `public` (anywhere), `private` (inside the class only), `protected` (class and children), `readonly` (set once).

## Exercise 4: inheritance

[`src/03-inheritance.ts`](src/03-inheritance.ts). `Student` and `Faculty` **extend** the abstract class `Person`; `ResearchScholar` extends `Student`. Real output:
```text
Student #1: Rajiya Patan | CSE | marks 92
Faculty #101: Dr. Anand
Research Scholar #2: Ravi Kumar | ECE | marks 88
instanceof checks: true false true
contact of a faculty: anand@example.com
```
`super(...)` calls the parent constructor, `super.describe()` calls the parent's method, `override` marks a replaced method, an `abstract` method must be implemented by every child, and the loop shows **polymorphism** (the same call `p.describe()` gives a different result for each kind of person).

## Exercise 5: interfaces

[`src/04-interfaces.ts`](src/04-interfaces.ts). Real output:
```text
plain object: { id: 2, name: 'Ravi Kumar', department: 'ECE', joinedYear: 2024 }
2 - Ravi Kumar (ECE), joined 2024
1 - Rajiya Patan (CSE), joined 2023
Rajiya Patan: average 92.0, grade A+
grade: A+
grade: A
Aisha Khan gets a scholarship of 25000 (Pass)
```
An **interface** describes the shape of an object (and disappears when compiled). A class uses `implements` to promise it has that shape, and may implement several interfaces. A plain object can satisfy an interface as well.

## Exercise 6: array of Student objects

[`src/05-student-array.ts`](src/05-student-array.ts). Real output:
```text
--- all students (for...of) ---
1. Rajiya Patan (CSE) - 92 - Pass
2. Ravi Kumar (ECE) - 71 - Pass
3. Sneha Reddy (CSE) - 85 - Pass
4. Aisha Khan (IT) - 64 - Pass
5. Kiran Rao (MECH) - 38 - Fail

--- as a table ---
┌─────────┬────┬────────────────┬────────────┬───────┬────────┐
│ (index) │ id │ name           │ department │ marks │ result │
├─────────┼────┼────────────────┼────────────┼───────┼────────┤
│ 0       │ 1  │ 'Rajiya Patan' │ 'CSE'      │ 92    │ 'Pass' │
│ 1       │ 2  │ 'Ravi Kumar'   │ 'ECE'      │ 71    │ 'Pass' │
│ 2       │ 3  │ 'Sneha Reddy'  │ 'CSE'      │ 85    │ 'Pass' │
│ 3       │ 4  │ 'Aisha Khan'   │ 'IT'       │ 64    │ 'Pass' │
│ 4       │ 5  │ 'Kiran Rao'    │ 'MECH'     │ 38    │ 'Fail' │
└─────────┴────┴────────────────┴────────────┴───────┴────────┘

--- CSE students (filter) ---
[ 'Rajiya Patan', 'Sneha Reddy' ]

--- topper (reduce) ---
Rajiya Patan with 92

--- sorted by marks, highest first ---
Rajiya Patan:92, Sneha Reddy:85, Ravi Kumar:71, Aisha Khan:64, Kiran Rao:38

--- average and failed students ---
class average: 70.0 | failed: [ 'Kiran Rao' ]

--- count per department (Record) ---
{ CSE: 2, ECE: 1, IT: 1, MECH: 1 }
```

## What the compiler catches

This is why we use TypeScript. These three mistakes are rejected **before** the program runs (real compiler messages):
```text
e.ts(4,3): error TS2540: Cannot assign to 'id' because it is a read-only property.
e.ts(5,15): error TS2341: Property 'marks' is private and only accessible within class 'Student'.
e.ts(6,7): error TS2322: Type 'string' is not assignable to type 'number'.
```
In plain JavaScript all three would silently run and give wrong results or fail later.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **TypeScript** | JavaScript plus types, compiled to normal JavaScript. |
| **`tsc`** | The TypeScript compiler. |
| **Type annotation** | `let age: number` says what kind of value a variable may hold. |
| **Union type** | `number \| string`: one of several types. |
| **`unknown` vs `any`** | `any` turns checking off; `unknown` forces you to check the type before use. |
| **Class / object** | A blueprint / a thing made from it with `new`. |
| **Inheritance** | A child class gets the properties and methods of its parent (`extends`). |
| **Interface** | A contract that lists the properties and methods an object must have. |
| **Abstract class** | A class that cannot be created directly; it forces children to implement some methods. |

## Questions your teacher may ask

**What is TypeScript and why do we use it?** A superset of JavaScript with static types. It finds errors while we write code, gives better editor help, and Angular is built with it.

**Can a browser run TypeScript?** No. It is compiled to JavaScript first (`tsc`).

**Difference between `interface` and `class`?** A class has code and creates objects. An interface only describes a shape and has no code; it is removed when compiled.

**Difference between `let`, `const` and `var`?** `const` cannot be reassigned, `let` can, both are block scoped. `var` is the old function-scoped form; avoid it.

**What are access modifiers?** `public`, `private`, `protected` and `readonly` control who can use or change a property.

**What is `override` and `super`?** `super` refers to the parent class; `override` marks that a method replaces the parent's method.

**Difference between `any` and `unknown`?** `any` disables type checking. `unknown` is safe: you must check the type (`typeof`) before using the value.

**What is polymorphism?** The same method call behaving differently depending on the real object type, as `describe()` did for Student, Faculty and ResearchScholar.
