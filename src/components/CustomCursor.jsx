import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    let mouse = { x: 0, y: 0 };
    let pos = { x: 0, y: 0 };

    const speed = 0.6;

    const update = () => {
      pos.x += (mouse.x - pos.x) * speed;
      pos.y += (mouse.y - pos.y) * speed;

      cursorRef.current.style.transform =
        `translate3d(${pos.x}px, ${pos.y}px, 0)`;

      requestAnimationFrame(update);
    };

    const moveCursor = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

    };

    window.addEventListener("mousemove", moveCursor);
    requestAnimationFrame(update);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return <div className="custom-cursor" ref={cursorRef}></div>;
}
