import React, { useState } from "react";
import useDebounce from "../hooks/useDebounce";

export default function DebounceDemo() {
  const [value, setValue] = useState("");
  const debouncedValue = useDebounce(value, 1000);

  return (
    <section>
      <h2>useDebounce Demo</h2>
      <input value={value} onChange={e => setValue(e.target.value)} />
      <p>Debounced Value: {debouncedValue}</p>
    </section>
  );
}
