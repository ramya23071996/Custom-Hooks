import React from "react";
import useHover from "../hooks/useHover";

export default function HoverDemo() {
  const [isHovered, ref] = useHover();

  return (
    <section>
      <h2>useHover Demo</h2>
      <div ref={ref} style={{
        width: 100, height: 100, background: isHovered ? "deepskyblue" : "gray"
      }}>
        {isHovered ? "Hovered!" : "Not hovered"}
      </div>
    </section>
  );
}
