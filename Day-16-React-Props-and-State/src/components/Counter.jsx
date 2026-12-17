import { useState } from "react";

// STATE: data a component owns and can change. When state changes, React draws the component again.
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <section className="card">
      <h2>Counter (useState)</h2>
      <p className="big" data-testid="count">{count}</p>
      <div className="row">
        <button onClick={() => setCount(count + 1)}>+ Increase</button>
        <button className="secondary" onClick={() => setCount(count - 1)}>- Decrease</button>
        <button className="danger" onClick={() => setCount(0)}>Reset</button>
      </div>
    </section>
  );
}
export default Counter;
