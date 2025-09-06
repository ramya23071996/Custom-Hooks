import React from "react";
import useTheme from "../hooks/useTheme";

export default function ThemeDemo() {
  const { theme, toggleTheme } = useTheme();

  return (
    <section>
      <h2>useTheme Demo</h2>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </section>
  );
}
