import { useEffect } from "react";
import { useLog } from "../LogContext.jsx";

// Exercise 1: a HIGHER ORDER COMPONENT is a FUNCTION that takes a component and returns a new,
// improved component. withLogger adds logging without touching the original component.
function withLogger(WrappedComponent) {
  function WithLogger(props) {
    const { add } = useLog();
    const name = WrappedComponent.displayName || WrappedComponent.name || "Component";

    useEffect(() => {
      add(`[withLogger] ${name} mounted`);
      return () => add(`[withLogger] ${name} unmounted`);
    }, [name, add]);

    useEffect(() => {
      add(`[withLogger] ${name} rendered with props: ${Object.keys(props).join(", ")}`);
    }, [props, name, add]);

    return <WrappedComponent {...props} />;   // pass every prop through unchanged
  }
  WithLogger.displayName = `withLogger(${WrappedComponent.displayName || WrappedComponent.name})`;
  return WithLogger;
}
export default withLogger;
