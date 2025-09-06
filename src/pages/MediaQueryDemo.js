import React from "react";
import useMediaQuery from "../hooks/useMediaQuery";

export default function MediaQueryDemo() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <section>
      <h2>useMediaQuery Demo</h2>
      <p>{isMobile ? "Mobile view" : "Desktop view"}</p>
    </section>
  );
}
