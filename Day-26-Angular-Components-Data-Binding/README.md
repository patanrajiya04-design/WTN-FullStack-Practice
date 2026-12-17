<p align="center"><img src="docs/banner.svg" alt="Day 26 - Components and Data Binding" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-surrealism-8E7CF0?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-5%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 26 · Components and Data Binding

**The four kinds of data binding in Angular: interpolation, property binding, event binding and two-way binding, all in one `StudentComponent`, plus a Student Profile page.**

**Design style of this day: surrealism.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Create StudentComponent | [`student.ts`](src/app/student/student.ts) |
| 2 | Interpolation `{{ }}` | [`student.html`](src/app/student/student.html) section 1 |
| 3 | Property binding `[property]` | [`student.html`](src/app/student/student.html) section 2 |
| 4 | Event binding `(event)` | [`student.html`](src/app/student/student.html) section 3 |
| 5 | Two-way binding with `ngModel` | [`student.html`](src/app/student/student.html) section 4 |
| 6 | Student Profile page | [`student-profile`](src/app/student-profile) |

## How to run it (step by step)

### 1. Install the tools (one time)
1. **Node.js** (LTS, version **22.12 or newer**): download from <https://nodejs.org> and install with all defaults. This also installs **npm**.
2. **Git**: <https://git-scm.com/downloads> (only to download the project).
3. **VS Code** (optional editor): <https://code.visualstudio.com>.

The Angular CLI does **not** have to be installed globally: it is part of the project and runs through `npm start` / `npx ng ...`. (If you want the `ng` command everywhere, as in the lab text, run `npm install -g @angular/cli`.)

Check the installation in a terminal (Command Prompt on Windows):
```bash
node -v
npm -v
```
`node -v` must show `v22.12` or higher (for example `v24.13.1`).

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-26-Angular-Components-Data-Binding
```

### 3. Install the packages and start the application
```bash
npm install
npm start
```
`npm install` downloads the libraries into a `node_modules` folder (the first time takes about a minute). `npm start` runs `ng serve`, the Angular development server. Open **<http://localhost:4200>**. Stop it with `Ctrl + C`.

### 4. Run the tests and the production build
```bash
npm test
npm run build
```
Expected: `Tests  5 passed (5)` and `Application bundle generation complete`. (No backend is needed.)

## What you will see

![Interpolation surrealism](screenshots/01-interpolation-surrealism.jpg)
*Interpolation surrealism*

![Property and event binding](screenshots/02-property-and-event-binding.jpg)
*Property and event binding*

## The four bindings at a glance

```text
 Class (TypeScript)                       Template (HTML)
 ─────────────────                        ───────────────
 studentName = 'Rajiya'   ── {{ }} ─────▶  shows the value                     (interpolation)
 photoUrl, isLocked       ── [ ] ───────▶  sets an element property            (property binding)
 addMark()                ◀── ( ) ──────   runs when the user clicks / types   (event binding)
 studentName              ◀── [( )] ───▶   field and variable stay equal       (two-way binding)
```

| Binding | Syntax | Direction | Example in this project |
|---|---|---|---|
| Interpolation | `{{ expression }}` | class → view | `Name: {{ studentName }}`, `{{ marks * 2 }}` |
| Property binding | `[property]="expression"` | class → view | `<img [src]="photoUrl">`, `[disabled]="isLocked"`, `[class.pass]="result === 'Pass'"` |
| Event binding | `(event)="method()"` | view → class | `(click)="addMark()"`, `(input)="onTyping($event)"` |
| Two-way binding | `[(ngModel)]="property"` | both ways | `<input [(ngModel)]="studentName">` |

`[(ngModel)]` is a "banana in a box": it is the property binding `[ngModel]` and the event binding `(ngModelChange)` written together. It needs `FormsModule` in the component's `imports`.

## The component code

```ts
@Component({
  selector: 'app-student',
  imports: [FormsModule],            // gives us [(ngModel)]
  templateUrl: './student.html',
})
export class Student {
  studentName = 'Rajiya Patan';
  marks = 92;
  isLocked = true;
  clicks = 0;

  get result(): string { return this.marks >= 40 ? 'Pass' : 'Fail'; }
  addMark(): void { if (this.marks < 100) this.marks += 1; this.clicks += 1; }
  toggleLock(): void { this.isLocked = !this.isLocked; }
}
```

## Student Profile page (Exercise 6)

[`StudentProfile`](src/app/student-profile/student-profile.ts) shows one student object: initials in a circle (`initials` is calculated in the class), name, department, id, semester, an e-mail link built with `[href]="'mailto:' + profile.email"`, and the skills as badges with `@for`.

## Properties and tests worth knowing
* `[class.pass]="result === 'Pass'"` adds the CSS class only when the condition is true.
* `$event` is the browser event object: `(event.target as HTMLInputElement).value` reads what was typed.
* The 5 tests click buttons, type into inputs and check the screen, so they prove each binding works.

## Questions your teacher may ask

**What is data binding?** The connection between the component class and the template, so the screen and the data stay in step.

**Difference between interpolation and property binding?** Interpolation puts text into the page. Property binding sets a DOM property (`src`, `disabled`, `value`) from an expression, keeping its real type (true/false, objects).

**What is event binding?** `(click)='method()'` calls a method of the class when the event happens. `$event` carries the event data.

**What is two-way binding and how do you use it?** `[(ngModel)]='property'` updates the input when the property changes and the property when the user types. `FormsModule` must be imported.

**Why do we write `imports: [FormsModule]` in the component?** Standalone components must name every directive or module they use in the template.

**What is a getter such as `get result()` used for?** A value calculated from other properties. The template uses it like a normal property.

**What is `[class.pass]`?** A class binding: the class `pass` is added when the expression is true.
