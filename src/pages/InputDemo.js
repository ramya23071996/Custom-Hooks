import React from "react";
import useInput from "../hooks/useInput";

export default function InputDemo() {
  const { value, onChange } = useInput("");

  return (
    <section>
      <h2>useInput Demo</h2>
      <input value={value} onChange={onChange} placeholder="Type here…" />
      <p>Value: {value}</p>
    </section>
  );
}
