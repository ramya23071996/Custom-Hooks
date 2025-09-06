import { useRef, useState, useEffect } from "react";
export default function useHover() {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onEnter = () => setIsHovered(true);
    const onLeave = () => setIsHovered(false);
    node.addEventListener("mouseenter", onEnter);
    node.addEventListener("mouseleave", onLeave);
    return () => {
      node.removeEventListener("mouseenter", onEnter);
      node.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return [isHovered, ref];
}
