import { useState } from "react";

// Exercise 1: onClick, onChange and onSubmit
function EventsDemo() {
  const [clicks, setClicks] = useState(0);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();          // stop the browser from reloading the page
    setSubmitted(text);
    setText("");
  };

  return (
    <section className="card">
      <h2>1. Events: onClick, onChange, onSubmit</h2>
      <button onClick={() => setClicks(clicks + 1)}>Clicked {clicks} times (onClick)</button>

      <form onSubmit={handleSubmit} style={{ marginTop: 14 }}>
        <label htmlFor="ev-text">Type something (onChange updates state on every key)</label>
        <input id="ev-text" value={text} onChange={(e) => setText(e.target.value)} />
        <p className="muted">Live preview: {text || "(empty)"}</p>
        <button type="submit">Submit (onSubmit)</button>
      </form>
      {submitted && <p className="notice success" data-testid="submitted">Submitted: {submitted}</p>}
    </section>
  );
}
export default EventsDemo;
