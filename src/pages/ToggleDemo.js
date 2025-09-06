import React from "react";
import useToggle from "../hooks/useToggle";

export default function ToggleDemo() {
  const [isOpen, toggle] = useToggle();

  return (
    <section>
      <h2>useToggle Demo</h2>
      <p>Status: {isOpen ? "Open" : "Closed"}</p>
      <button onClick={toggle}>Toggle</button>
    </section>
  );
}
