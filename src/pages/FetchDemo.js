import React from "react";
import useFetch from "../hooks/useFetch";

export default function FetchDemo() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/posts/1");

  return (
    <section>
      <h2>useFetch Demo</h2>
      {loading && <p>Loading…</p>}
      {error && <p>Error loading data</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </section>
  );
}
