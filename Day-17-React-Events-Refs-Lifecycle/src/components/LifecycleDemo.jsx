import { useCallback, useState } from "react";
import ClassLifecycle from "./ClassLifecycle.jsx";
import HooksLifecycle from "./HooksLifecycle.jsx";

function LifecycleDemo() {
  const [show, setShow] = useState(true);
  const [lines, setLines] = useState([]);
  const log = useCallback((text) => setLines((old) => [...old, text]), []);

  return (
    <section>
      <h2>3 and 4. Lifecycle: class methods and useEffect</h2>
      <div className="row">
        <button onClick={() => setShow(!show)}>{show ? "Unmount both components" : "Mount both components"}</button>
        <button className="secondary" onClick={() => setLines([])}>Clear log</button>
      </div>
      <div className="grid" style={{ marginTop: 12 }}>
        {show && <ClassLifecycle log={log} />}
        {show && <HooksLifecycle log={log} />}
      </div>
      <pre className="log" data-testid="log">{lines.length ? lines.join("\n") : "(the lifecycle log appears here)"}</pre>
    </section>
  );
}
export default LifecycleDemo;
