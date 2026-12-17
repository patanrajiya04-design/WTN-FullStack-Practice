<p align="center"><img src="docs/banner.svg" alt="Day 15 - React Components and JSX" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-swiss-E30613?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-2%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 15 · React Components and JSX

**The page is divided into components: Header, Footer, StudentList, StudentDetails and a reusable StudentCard. Five students are displayed using component composition.**

**Design style of this day: swiss.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Create Header, Footer, StudentList and StudentDetails | [`src/components/`](src/components) |
| 2 | Display the components inside App.jsx | [`src/App.jsx`](src/App.jsx) |
| 3 | Create reusable StudentCard components | [`StudentCard.jsx`](src/components/StudentCard.jsx) |
| 4 | Display 5 student records using composition | [`StudentList.jsx`](src/components/StudentList.jsx) maps 5 students to 5 cards |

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
cd WTN-FullStack-Practice/Day-15-React-Components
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
Expected: `Tests  2 passed (2)` and `built in ...ms`. (No backend is needed.)

## What you will see

![Student cards swiss](screenshots/01-student-cards-swiss.jpg)
*Student cards swiss*

## The component tree

```mermaid
flowchart TD
    App --> Header
    App --> StudentList
    StudentList --> C1["StudentCard (Rajiya)"]
    StudentList --> C2["StudentCard (Ravi)"]
    StudentList --> C3["... 3 more cards"]
    App --> StudentDetails
    App --> Footer
```

**Composition** means building a big component out of smaller ones. `StudentList` does not know how a card looks; it only places one `StudentCard` per student.

## Code walkthrough

**Reusable `StudentCard`:** written once, used five times with different data.
```jsx
<StudentCard key={s.id} student={s} selected={s.id === selectedId} onSelect={onSelect} />
```
**List rendering with `map`:** `students.map(s => <StudentCard ... />)` turns an array of data into an array of components. The **`key`** prop (`s.id`) lets React recognise each item when the list changes.

**Selecting a student:** `App.jsx` keeps the selected student in state. A card calls `onSelect(student)`; the parent stores it; `StudentDetails` receives it as a prop. Data flows **down** through props, events flow **up** through functions.

**Conditional rendering:** `StudentDetails` shows a hint when no student is selected, and the table when one is.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Component composition** | Building bigger components by placing smaller ones inside. |
| **Reusable component** | One component used many times with different props. |
| **`map()` and `key`** | Turns a list of data into a list of elements; the key identifies each item. |
| **Lifting state up** | The parent owns the shared data (`selected`) and passes it to children. |
| **Conditional rendering** | Showing different JSX depending on a condition (`if (!student) return ...`). |

## Questions your teacher may ask

**What is component composition?** Building a UI from small components placed inside bigger ones, like StudentCard inside StudentList.

**Why do we give a `key` to list items?** So React can match each item with its previous version and update only what changed. The key must be unique among siblings, such as the student id.

**Why must component names start with a capital letter?** React treats lowercase names like `div` as HTML tags and capitalised names like `StudentCard` as components.

**How does a child component send information to its parent?** The parent passes a function as a prop (`onSelect`) and the child calls it.

**What is the difference between props and state?** Props come from outside and are read-only. State belongs to the component and can change (Day 16).
