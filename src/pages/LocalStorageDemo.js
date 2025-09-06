import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function LocalStorageDemo() {
  const [theme, setTheme] = useLocalStorage("theme", "dark");

  return (
    <section>
      <h2>useLocalStorage Demo</h2>
      <p>Theme: {theme}</p>
      <button onClick={() => setTheme("dark")}>Dark</button>
      <button onClick={() => setTheme("light")}>Light</button>
    </section>
  );
}
