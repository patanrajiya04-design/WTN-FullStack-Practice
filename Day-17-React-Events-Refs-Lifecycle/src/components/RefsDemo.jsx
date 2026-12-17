import { useRef, useState } from "react";

// Exercise 2: useRef - a direct handle to a DOM element, without re-rendering.
function RefsDemo() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const [value, setValue] = useState("");

  return (
    <section className="card">
      <h2>2. Refs: focus, read value, access a DOM element</h2>
      <label htmlFor="ref-input">Student name</label>
      <input id="ref-input" ref={inputRef} placeholder="Type a name here" />
      <div className="row" style={{ marginTop: 10 }}>
        <button onClick={() => inputRef.current.focus()}>Focus the input</button>
        <button className="secondary" onClick={() => setValue(inputRef.current.value)}>Read the value</button>
        <button className="secondary" onClick={() => {
          boxRef.current.style.background = "#c7d2fe";
          boxRef.current.textContent = `This box is ${boxRef.current.offsetWidth}px wide (read from the DOM node).`;
        }}>Change the box</button>
      </div>
      <p data-testid="read-value">Value read through the ref: <strong>{value || "(nothing yet)"}</strong></p>
      <div ref={boxRef} className="notice info">A normal div. Click "Change the box".</div>
    </section>
  );
}
export default RefsDemo;
