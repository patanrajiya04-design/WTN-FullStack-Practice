import { useEffect, useRef, useState } from "react";

// Exercise 4: the same three phases with useEffect.
function HooksLifecycle({ log }) {
  const [count, setCount] = useState(0);
  const firstRender = useRef(true);

  // componentDidMount + componentWillUnmount: an effect with [] runs once; its cleanup runs on removal
  useEffect(() => {
    log("hooks: useEffect([]) - mounted");
    return () => log("hooks: cleanup of useEffect([]) - unmounting");
  }, []);

  // componentDidUpdate: an effect that depends on [count] runs when count changes
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    log(`hooks: useEffect([count]) - count changed to ${count}`);
  }, [count]);

  return (
    <div className="card">
      <h3>Function component with useEffect</h3>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
}
export default HooksLifecycle;
