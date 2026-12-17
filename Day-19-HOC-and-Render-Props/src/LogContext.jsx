import { createContext, useCallback, useContext, useState } from "react";

// A tiny shared log so the logger messages are visible on the page, not only in the console.
const LogContext = createContext({ add: () => {} });

export function LogProvider({ children }) {
  const [lines, setLines] = useState([]);
  const add = useCallback((text) => {
    console.log(text);
    setLines((old) => [...old.slice(-9), text]);
  }, []);
  return <LogContext.Provider value={{ lines, add }}>{children}</LogContext.Provider>;
}
export const useLog = () => useContext(LogContext);
