<p align="center"><img src="docs/banner.svg" alt="Day 14 - Introduction to React and Project Setup" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-minimalism-111111?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-1%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 14 · Introduction to React and Project Setup

**You install Node.js, create a React application with Vite, learn what every file does, and build your first component: a Welcome card with student information.**

**Design style of this day: minimalism.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Install Node.js and npm | [Step 1 of the run guide](#1-install-the-tools-one-time) |
| 2 | Create a React application | [Project files](#how-the-project-was-created) (`npm create vite`) |
| 3 | Understand package.json, src, public, App.jsx, main.jsx | [File tour](#file-tour-exercise-3) |
| 4 | Welcome component displaying student information | [`src/components/Welcome.jsx`](src/components/Welcome.jsx) |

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
cd WTN-FullStack-Practice/Day-14-React-Intro-and-Setup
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
Expected: `Tests  1 passed (1)` and `built in ...ms`. (No backend is needed.)

## What you will see

![Welcome component minimalism](screenshots/01-welcome-component-minimalism.jpg)
*Welcome component minimalism*

## How the project was created

The lab says to run these commands (Vite is the modern replacement of the deprecated Create React App):
```bash
npm create vite@latest student-react-app -- --template react
cd student-react-app
npm install
npm run dev
```
In this repository the same files already exist, so **you only need `npm install` and `npm run dev`** as shown above. (`create vite` asks a few questions and writes the files below; the project here was written by hand with the same structure and a pinned list of versions, so every computer installs exactly the same libraries.)

## File tour (Exercise 3)

```text
Day-14-React-Intro-and-Setup/
├── package.json        the project card: name, scripts and the libraries it needs
├── package-lock.json   the exact version of every library (do not edit)
├── vite.config.js      settings of the dev server and the test runner
├── index.html          the ONE html page; it has an empty <div id="root">
├── public/             files copied as they are (images, icons). Holds `favicon.svg`, the small icon in the browser tab
└── src/
    ├── main.jsx        the entry point: puts <App /> inside the div#root
    ├── App.jsx         the ROOT component
    ├── styles.css      the design
    ├── data/students.js    sample data
    └── components/Welcome.jsx   our first component
```

| File / folder | What it does |
|---|---|
| `package.json` | Lists **dependencies** (`react`, `react-dom`) and **scripts**: `npm run dev` (start), `npm run build` (make the final website in `dist/`), `npm test` (run tests). |
| `src/` | All our own code lives here. |
| `public/` | Static files served without any processing. |
| `index.html` | Vite starts from this page. The line `<script type="module" src="/src/main.jsx">` loads our code. |
| `main.jsx` | `createRoot(document.getElementById("root")).render(<App />)` starts React. `StrictMode` helps to find mistakes in development. |
| `App.jsx` | The top component. Everything else is placed inside it. |

## The Welcome component (Exercise 4)

```jsx
function Welcome({ student }) {
  return (
    <section className="card">
      <h2>Welcome, {student.name}!</h2>
      ...
    </section>
  );
}
```
* A **component** is a JavaScript function that returns **JSX**, which looks like HTML but lives inside JavaScript.
* `{ ... }` inside JSX means "put a JavaScript value here".
* `student` is a **prop**: data given to the component by its parent (`<Welcome student={students[0]} />` in `App.jsx`).

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **React** | A JavaScript library to build user interfaces from small reusable pieces called components. |
| **Vite** | The tool that runs your project while you work and builds it for the web. It is very fast. |
| **npm** | The package manager. `npm install` downloads libraries. |
| **JSX** | HTML-like syntax inside JavaScript. The browser cannot read it, so Vite converts it. |
| **Component** | A function that returns a piece of the page. Its name starts with a capital letter. |
| **Props** | The input of a component, like the parameters of a function. |
| **Virtual DOM** | React keeps a light copy of the page in memory and updates only what changed. |

## Questions your teacher may ask

**What is React?** A JavaScript library from Facebook (Meta) for building user interfaces with reusable components.

**Why Vite and not Create React App?** Create React App is deprecated. Vite starts in milliseconds, rebuilds instantly and is the recommended tool today.

**What does `npm install` do?** It reads `package.json` and downloads all the listed libraries into `node_modules`.

**What is the difference between `package.json` and `package-lock.json`?** `package.json` says which libraries and roughly which versions we want. The lock file records the exact versions that were installed so everyone gets the same ones.

**What is the role of `main.jsx`?** It is the entry point. It finds the `div#root` in `index.html` and renders the `App` component into it.

**What is JSX? Can the browser run it?** JSX is HTML-like syntax in JavaScript. The browser cannot run it directly, so the build tool converts it to normal JavaScript.

**What is a component?** A reusable function that returns JSX. Components can contain other components.
