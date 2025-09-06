import React, { useState } from "react";
import useClipboard from "../hooks/useClipboard";

export default function ClipboardDemo() {
  const [text, setText] = useState("Copy Me!");
  const { copy } = useClipboard();

  return (
    <section>
      <h2>useClipboard Demo</h2>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => copy(text)}>Copy</button>
    </section>
  );
}
