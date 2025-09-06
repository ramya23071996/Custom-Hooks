import React, { useState } from "react";
import usePrevious from "../hooks/usePrevious";

export default function PreviousDemo() {
  const [value, setValue] = useState("");
  const prevValue = usePrevious(value);

  return (
    <section>
      <h2>usePrevious Demo</h2>
      <input value={value} onChange={e => setValue(e.target.value)} />
      <p>Current: {value}</p>
      <p>Previous: {prevValue}</p>
    </section>
  );
}
