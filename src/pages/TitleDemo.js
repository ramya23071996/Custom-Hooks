import React, { useState } from "react";
import useTitle from "../hooks/useTitle";

export default function TitleDemo() {
  const [title, setTitle] = useState("My Page Title");
  useTitle(title);

  return (
    <section>
      <h2>useTitle Demo</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <p>Current Title: {title}</p>
    </section>
  );
}
