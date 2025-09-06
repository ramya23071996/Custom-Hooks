import React from "react";
import useTimeout from "../hooks/useTimeout";

export default function TimeoutDemo() {
  const handleTimeout = () => alert("Hello!");
  useTimeout(handleTimeout, 3000);

  return (
    <section>
      <h2>useTimeout Demo</h2>
      <p>Alert fires after 3 seconds.</p>
    </section>
  );
}
