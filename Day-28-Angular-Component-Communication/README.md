<p align="center"><img src="docs/banner.svg" alt="Day 28 - Nested Components and Component Communication" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-pixel%20art-FF4F8B?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-6%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 28 · Nested Components and Component Communication

**How a parent and a child component talk to each other: data goes down with `@Input`, events go up with `@Output` and `EventEmitter`, and a reusable `StudentCard` is shown many times.**

**Design style of this day: pixel art.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | ParentComponent and ChildComponent | [`parent`](src/app/parent), [`child`](src/app/child) |
| 2 | Pass student data from parent to child with `@Input` | [`child.ts`](src/app/child/child.ts) |
| 3 | Send the selected student up with `@Output` and `EventEmitter` | [`child.ts`](src/app/child/child.ts), [`parent.html`](src/app/parent/parent.html) |
| 4 | Reusable StudentCard component | [`student-card`](src/app/student-card) |
| 5 | Show many cards from the parent | [`parent.html`](src/app/parent/parent.html) |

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
cd WTN-FullStack-Practice/Day-28-Angular-Component-Communication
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

![Input output pixel art](screenshots/01-input-output-pixel-art.jpg)
*Input output pixel art*

## The idea

```text
            ParentComponent  (owns the data: students, featured, selected)
              │        ▲
   [student]  │        │  (selected)="onStudentSelected($event)"
   @Input     ▼        │  @Output + EventEmitter
            ChildComponent / StudentCard
```
**Data flows down, events flow up.** A child never changes the parent's data directly; it only announces "this student was picked" and the parent decides what to do.

## Code

Child:
```ts
export class ChildComponent {
  @Input({ required: true }) student!: StudentRecord;       // value comes from the parent
  @Output() selected = new EventEmitter<StudentRecord>();   // event goes to the parent
  select(): void { this.selected.emit(this.student); }
}
```
Parent template:
```html
<app-child [student]="featured" (selected)="onStudentSelected($event)" />
```
Reusable card used five times:
```html
@for (s of students; track s.id) {
  <app-student-card [student]="s" [highlight]="selected?.id === s.id" (picked)="onStudentSelected($event)" />
}
```
* `required: true` makes Angular report an error at build time if a parent forgets the input.
* `$event` in `(selected)="onStudentSelected($event)"` is the value given to `emit(...)`.
* Changing `featured` in the parent (the first button) immediately changes what the child shows, because an `@Input` is re-read on every change.

## Questions your teacher may ask

**What is `@Input`?** A decorator that lets a parent pass a value into a child component through a property binding `[name]="value"`.

**What is `@Output`?** A property of type `EventEmitter` through which a child sends an event to its parent.

**How does the parent receive the event?** With event binding on the child tag: `(selected)="method($event)"`.

**Why make a reusable StudentCard?** So the same piece of screen is written once and used everywhere; changing it changes every place.

**Can siblings talk to each other?** Not directly. They share data through the parent or through a service (Day 30).

**What is `required: true` on an input?** The compiler refuses to build if the parent does not supply the value.
