<p align="center"><img src="docs/banner.svg" alt="Day 19 - Higher Order Components and Render Props" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-glassmorphism-A78BFA?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-3%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 19 · Higher Order Components and Render Props

**Two patterns to reuse logic between components: a Higher Order Component (`withLogger`) and a render prop (`DataFilter`).**

**Design style of this day: glassmorphism.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Create a Higher Order Component named withLogger | [`src/hoc/withLogger.jsx`](src/hoc/withLogger.jsx) |
| 2 | Use it to wrap StudentList and CourseList | [`StudentList.jsx`](src/components/StudentList.jsx), [`CourseList.jsx`](src/components/CourseList.jsx) |
| 3 | A simple render props example | [`src/render-props/DataFilter.jsx`](src/render-props/DataFilter.jsx) |
| 4 | Compare normal components, HOC and render props | [table below](#comparison-exercise-4) |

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
cd WTN-FullStack-Practice/Day-19-HOC-and-Render-Props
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

![Student list glassmorphism](screenshots/01-student-list-glassmorphism.jpg)
*Student list glassmorphism*

## Higher Order Component

A **HOC is a function that takes a component and returns a new component** with extra behaviour. The original is not changed.

```jsx
function withLogger(WrappedComponent) {
  function WithLogger(props) {
    useEffect(() => { add(`[withLogger] ${name} mounted`); return () => add(`... unmounted`); }, []);
    return <WrappedComponent {...props} />;      // pass all props through
  }
  return WithLogger;
}
export default withLogger(StudentList);          // StudentList now logs, without any change inside it
```
In the app, press **Hide CourseList**: the log panel prints `[withLogger] CourseList unmounted`. The log lines are also written to the browser console (open it with F12).

## Render props

`DataFilter` owns the search **logic** (the text box, the state, the filtering) but not the **look**. The parent passes a function and `DataFilter` calls it with the filtered items:
```jsx
<DataFilter items={students} fields={["name", "department"]}
            render={(list) => <ul>{list.map(s => <li key={s.id}>{s.name}</li>)}</ul>} />
```
The page uses the same `DataFilter` twice: once showing students as a list and once showing courses as badges.

## Comparison (Exercise 4)

| | **Normal component** | **Higher Order Component** | **Render props** |
|---|---|---|---|
| What is it? | A function that returns JSX | A function that takes a component and returns a new component | A component that gets a function prop and calls it to draw |
| Reuses | The look | Behaviour (logging, auth, loading) | Behaviour and state, caller chooses the look |
| Example here | `StudentList` | `withLogger(StudentList)` | `<DataFilter render={...} />` |
| Where the logic lives | Inside the component | In a wrapper outside the component | In the component that calls `render` |
| Drawbacks | Logic is repeated in each component | "Wrapper hell" with many HOCs; props can clash | Nested callbacks are harder to read |
| Modern alternative | | **Custom hooks** | **Custom hooks** |

Today most of this is written as **custom hooks** (for example `useLog()` in this project). HOCs and render props are still asked in interviews and exist in many older codebases.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **HOC** | A function that wraps a component to give it extra powers. Its name usually starts with `with`. |
| **Render prop** | A prop whose value is a function that returns JSX. |
| **Cross-cutting concern** | Something many components need: logging, security, loading. |
| **Props pass-through** | `{...props}` forwards everything to the wrapped component. |
| **`displayName`** | The name shown in React DevTools; we set it to `withLogger(StudentList)`. |

## Questions your teacher may ask

**What is a Higher Order Component?** A function that accepts a component and returns an enhanced component, used to share behaviour between components.

**Why do we write `{...props}` in a HOC?** To pass all props received by the wrapper on to the wrapped component, so it works exactly as before.

**What is a render prop?** A prop that is a function. The component calls it to know what to draw, so the logic is shared but the look is chosen by the user of the component.

**HOC or render props: which one would you choose today?** Usually a custom hook. HOCs and render props are older patterns; both still work.

**Is `withLogger` changing `StudentList`?** No. It creates a new component that contains `StudentList`. The original is untouched.
