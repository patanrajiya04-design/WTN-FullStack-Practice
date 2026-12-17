import EventsDemo from "./components/EventsDemo.jsx";
import RefsDemo from "./components/RefsDemo.jsx";
import LifecycleDemo from "./components/LifecycleDemo.jsx";

function App() {
  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 17 - Events, Refs and Lifecycle</p>
      </header>
      <EventsDemo />
      <div style={{ height: 16 }} />
      <RefsDemo />
      <div style={{ height: 16 }} />
      <LifecycleDemo />
    </div>
  );
}
export default App;
