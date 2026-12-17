<p align="center"><img src="docs/banner.svg" alt="Day 17 - React Events, Refs and Lifecycle" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-neo%20brutalism-FF6B9D?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-3%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 17 · React Events, Refs and Lifecycle

**We handle events (`onClick`, `onChange`, `onSubmit`), use `useRef` to reach DOM elements, and compare the lifecycle methods of a class component with `useEffect`.**

**Design style of this day: neo brutalism.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | onClick, onChange, onSubmit | [`EventsDemo.jsx`](src/components/EventsDemo.jsx) |
| 2 | useRef: focus an input, read its value, access a DOM element | [`RefsDemo.jsx`](src/components/RefsDemo.jsx) |
| 3 | Class lifecycle: componentDidMount, componentDidUpdate, componentWillUnmount | [`ClassLifecycle.jsx`](src/components/ClassLifecycle.jsx) |
| 4 | The same with useEffect | [`HooksLifecycle.jsx`](src/components/HooksLifecycle.jsx) |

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
cd WTN-FullStack-Practice/Day-17-React-Events-Refs-Lifecycle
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
Expected: `Tests  3 passed (3)` and `built in ...ms`. (No backend is needed.)

## What you will see

![Events neo brutalism](screenshots/01-events-neo-brutalism.jpg)
*Events neo brutalism*

![Lifecycle log strictmode](screenshots/02-lifecycle-log-strictmode.jpg)
*Lifecycle log strictmode*

## Code walkthrough

### Events (Exercise 1)
| Event | Where | What happens |
|---|---|---|
| `onClick` | the counter button | `setClicks(clicks + 1)` |
| `onChange` | the text box | runs on **every key press**; `e.target.value` is stored in state |
| `onSubmit` | the form | `event.preventDefault()` stops the page reload, then the text is saved |

### Refs (Exercise 2)
A **ref** (`useRef`) is a box whose `.current` holds a real DOM element. Changing it does **not** re-render the component.
```jsx
const inputRef = useRef(null);
<input ref={inputRef} />
inputRef.current.focus();        // focus the input
inputRef.current.value;          // read what was typed
boxRef.current.offsetWidth;      // access a DOM property
```
Use refs only for things React state cannot do well: focus, scrolling, measuring, playing a video.

### Lifecycle (Exercises 3 and 4)

| Phase | Class component | Function component with hooks |
|---|---|---|
| Appears on the screen (**mount**) | `componentDidMount()` | `useEffect(() => { ... }, [])` |
| Changes (**update**) | `componentDidUpdate(prevProps, prevState)` | `useEffect(() => { ... }, [count])` |
| Removed (**unmount**) | `componentWillUnmount()` | the **function returned** by the effect (cleanup) |

The page has a button **"Unmount both components"**. Press it and watch the log at the bottom: the cleanup messages appear.

### Why do I see "mounted" twice? (React StrictMode)

`main.jsx` wraps the app in `<StrictMode>`. In **development only**, React deliberately mounts every component, unmounts it and mounts it again, to prove that your cleanup code works. This is the **real log captured when the page opened**:

```text
class: componentDidMount - component is on the screen
hooks: useEffect([]) - mounted
class: componentWillUnmount - cleaning up
hooks: cleanup of useEffect([]) - unmounting
class: componentDidMount - component is on the screen
hooks: useEffect([]) - mounted
hooks: useEffect([count]) - count changed to 0
```
So **mount, unmount, mount** is **not a bug**. It does not happen in the production build (`npm run build`), and the tests, which do not use StrictMode, show each message once. (The last line appears because StrictMode also repeats the `[count]` effect.)

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Synthetic event** | React's wrapper around the browser event, so it works the same in every browser. |
| **`preventDefault()`** | Stops the browser default action (a form submit would reload the page). |
| **`useRef`** | A box that survives re-renders. Often holds a DOM element. |
| **Lifecycle** | The life of a component: mount, update, unmount. |
| **Dependency array** | The list at the end of `useEffect`. `[]` = once, `[count]` = when count changes, none = after every render. |
| **Cleanup function** | The function returned from an effect. It runs before the next effect and on unmount. |

## Questions your teacher may ask

**What is the difference between `onChange` in React and in plain HTML?** React `onChange` fires on every key press (like the HTML `input` event), not only when the field loses focus.

**Why call `event.preventDefault()` in `onSubmit`?** A normal form submit reloads the page and we would lose the React state.

**What is `useRef` used for? Does changing it re-render?** To hold a reference to a DOM element or any value that must survive renders. Changing `ref.current` does not re-render.

**Name the three class lifecycle methods and their hooks equivalent.** componentDidMount = `useEffect(fn, [])`; componentDidUpdate = `useEffect(fn, [dep])`; componentWillUnmount = the cleanup function returned by the effect.

**Why did your lifecycle log show mount, unmount, mount?** StrictMode runs effects twice in development to check cleanup. It does not happen in production.

**What happens if you forget the dependency array?** The effect runs after every render, which can cause slow pages or infinite loops.
