<p align="center"><img src="docs/banner.svg" alt="Day 27 - Directives and Pipes" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-scrapbook-C9A66B?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-6%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 27 · Directives and Pipes

**The new built-in control flow (`@if`, `@for`, `@switch`), the traditional directives (`*ngIf`, `*ngFor`, `*ngSwitch`), the attribute directives `ngClass` and `ngStyle`, the built-in pipes, and a Student List with department filtering.**

**Design style of this day: scrapbook.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Control flow `@if`, `@for`, `@switch` | [`control-flow`](src/app/control-flow) |
| 2 | Traditional `*ngIf`, `*ngFor`, `*ngSwitch` | [`traditional-directives`](src/app/traditional-directives) |
| 3 | Attribute directives `ngClass`, `ngStyle` | [`attribute-directives`](src/app/attribute-directives) |
| 4 | Pipes: uppercase, lowercase, date, currency, number | [`pipes-demo`](src/app/pipes-demo) |
| 5 | Student list with department filtering | [`student-list`](src/app/student-list) |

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
cd WTN-FullStack-Practice/Day-27-Angular-Directives-and-Pipes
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
Expected: `Tests  6 passed (6)` and `Application bundle generation complete`. (No backend is needed.)

## What you will see

![Ngclass and pipes scrapbook](screenshots/01-ngclass-and-pipes-scrapbook.jpg)
*Ngclass and pipes scrapbook*

## Control flow: new and old syntax side by side

| Purpose | New (Angular 17+, use this) | Traditional (still works) |
|---|---|---|
| Condition | `@if (show) { ... } @else { ... }` | `<div *ngIf="show; else other">` |
| Loop | `@for (s of students; track s.id) { ... } @empty { ... }` | `<li *ngFor="let s of students; trackBy: trackById">` |
| Choice | `@switch (grade) { @case ('A') { ... } @default { ... } }` | `<span [ngSwitch]="grade"><b *ngSwitchCase="'A'">`  |

Why the new syntax is better: it needs no import, it is easier to read, `track` is required (so lists update fast) and `@for` has `@empty`.
The old directives are standalone too, so the component has to import `NgIf`, `NgFor`, `NgSwitch`, `NgSwitchCase` and `NgSwitchDefault`.

## Attribute directives

```html
<li [ngClass]="{ 'badge': highlight, 'pass': highlight && s.marks >= 40, 'fail': highlight && s.marks < 40 }"
    [ngStyle]="{ 'font-size.px': fontSize, 'font-weight': s.marks >= 90 ? 'bold' : 'normal' }">
```
* **`ngClass`** adds or removes CSS classes depending on conditions (a green badge for pass, red for fail).
* **`ngStyle`** sets inline styles from values in the class (the "Bigger text" button changes `fontSize`).
* A *structural* directive changes the **structure** of the page (adds or removes elements). An *attribute* directive changes the **look or behaviour** of an element that stays.

## Pipes

A pipe changes how a value is **displayed**; the data stays the same.

| Pipe | Template | Result for our data |
|---|---|---|
| `uppercase` | `{{ s.name \| uppercase }}` | `RAJIYA PATAN` |
| `lowercase` | `{{ s.department \| lowercase }}` | `cse` |
| `date` | `{{ s.joined \| date: 'dd MMM yyyy' }}` | `15 Jun 2023` |
| `currency` | `{{ s.fee \| currency: 'INR' : 'symbol' : '1.2-2' }}` | `₹85,000.00` |
| `number` | `{{ average \| number: '1.2-2' }}` | `70.00` |

In `'1.2-2'` the numbers mean: at least 1 digit before the point, between 2 and 2 digits after it.

## Student list with department filtering (Exercise 5)

```ts
departments = ['All', ...new Set(STUDENTS.map((s) => s.department))];   // All, CSE, ECE, IT, MECH
selected = 'All';
get filtered() {
  return this.selected === 'All' ? this.students : this.students.filter((s) => s.department === this.selected);
}
```
```html
<select [(ngModel)]="selected"> @for (d of departments; track d) { <option [value]="d">{{ d }}</option> } </select>
@for (s of filtered; track s.id) { <app-card .../> } @empty { <p>No students in this department.</p> }
```
Choosing `CSE` shows `2 of 5 students` (Rajiya and Sneha); the test checks exactly that.

## Questions your teacher may ask

**What is a directive?** A class that adds behaviour to an element in a template. Components are directives with a template. The other two kinds are structural and attribute directives.

**Structural vs attribute directive?** Structural ones add or remove elements (`@if`, `@for`, `*ngIf`). Attribute ones change the look or behaviour of an existing element (`ngClass`, `ngStyle`).

**Why did Angular replace `*ngIf` and `*ngFor` with `@if` and `@for`?** The new block syntax is faster, needs no imports, is easier to read and forces `track` in loops.

**What is `track` in `@for` for?** It tells Angular how to recognise the same item between renders (usually the id), so it can reuse the elements instead of rebuilding them.

**What is a pipe? Can you make your own?** A function used in the template with `|` to format a value. Yes, with `@Pipe` and a `transform` method.

**What is the difference between `ngClass` and `[class.name]`?** `[class.name]` toggles one class. `ngClass` can set several classes at once from an object or array.

**Why is the date pipe given a format string?** Because dates can be shown in many ways. `dd MMM yyyy` gives `15 Jun 2023`.
