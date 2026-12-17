<p align="center"><img src="docs/banner.svg" alt="Day 16 - React Props and State" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-brutalism-000000?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-5%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 16 · React Props and State

**Props carry data into a component, state lets a component remember and change data. We build a counter, a marks calculator and a student search.**

**Design style of this day: brutalism.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | StudentCard with props (id, name, department, marks) | [`StudentCard.jsx`](src/components/StudentCard.jsx) |
| 2 | Counter application with useState | [`Counter.jsx`](src/components/Counter.jsx) |
| 3 | Marks calculator: total, average, Pass or Fail | [`MarksCalculator.jsx`](src/components/MarksCalculator.jsx) |
| 4 | Student search using state | [`StudentSearch.jsx`](src/components/StudentSearch.jsx) |

## How to run it (step by step)

### 1. Install the tools (one time)
1. **Node.js** (LTS, version **22.12 or newer**): download from <https://nodejs.org> and install with all defaults. This also installs **npm**.
2. **Git**: <https://git-scm.com/downloads> (only to download the project).
3. **VS Code** (optional editor): <https://code.visualstudio.com>.

Check the installation in a terminal (Command Prompt on Windows):
```bash
node -v
npm -v
```
`node -v` must show `v22.12` or higher (for example `v24.13.1`).

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-16-React-Props-and-State
```

### 3. Install the packages and start the application
```bash
npm install
npm run dev
```
`npm install` downloads the libraries into a `node_modules` folder (the first time takes about a minute). `npm run dev` starts the development server. Open the address it prints, normally **<http://localhost:5173>**. Stop the server with `Ctrl + C`.

### 4. Run the tests and the production build
```bash
npm test
npm run build
```
Expected: `Tests  5 passed (5)` and `built in ...ms`. (No backend is needed.)

## What you will see

![Props state brutalism](screenshots/01-props-state-brutalism.jpg)
*Props state brutalism*

## Props versus state

| | Props | State |
|---|---|---|
| Who owns it? | The **parent** | The **component itself** |
| Can the component change it? | **No** (read-only) | **Yes**, with the setter function |
| Example here | `name`, `marks` of a StudentCard | `count` of the Counter, the `query` of the search |
| When it changes | The parent re-renders the child | React re-draws the component |

## Code walkthrough

**Counter:** `const [count, setCount] = useState(0);` gives the current value and a function to change it. Calling `setCount(count + 1)` makes React draw the component again with the new number. Never write `count = count + 1`; React would not notice.

**Marks calculator:** five input boxes are stored in one array in state. The total, average and result are **calculated during rendering** from that state, so they can never be out of date:
```jsx
const total = numbers.reduce((sum, n) => sum + n, 0);
const average = total / SUBJECTS.length;
const passed = allEntered && numbers.every((n) => n >= PASS_MARK);
```
Rule used: a student **passes only if every subject is at least 35** (so one very low mark means Fail even when the average is high). This is the rule we chose for the exercise.

**Search:** the text typed in the box is state. The visible list is *derived* with `students.filter(...)` and is not stored separately. This avoids two copies of the same data getting out of sync.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Props** | Arguments passed to a component by its parent. |
| **State** | Memory of a component. |
| **`useState`** | A hook that returns `[value, setValue]`. |
| **Derived data** | A value calculated from state while rendering instead of stored again. |
| **Controlled input** | An input whose value comes from state (`value={...}` with `onChange`). |
| **Re-render** | React calls the component function again after state changed. |

## Questions your teacher may ask

**What is the difference between props and state?** Props are passed from the parent and cannot be changed by the receiver. State is owned by the component and changes with its setter function.

**Why can't we write `count = count + 1`?** React only re-renders when the setter (`setCount`) is called. Changing the variable directly changes nothing on the screen.

**What does `useState(0)` return?** An array with two items: the current value (starting at 0) and a function to update it.

**How is your Pass or Fail decided?** The student passes only when all five subjects are 35 or more. The code checks `numbers.every(n => n >= 35)`.

**Why is the filtered list not stored in state?** It can be calculated from `students` and `query`. Storing it again would create duplicate data that can become inconsistent.
