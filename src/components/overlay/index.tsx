import "./index.css";

import { useRef, useState, type ReactNode } from "react";

const noop = () => {};

export function Overlay({
  children,
}: {
  children: (exit: (cb: () => void) => void) => ReactNode;
}) {
  const [exiting, setExiting] = useState(false);
  const after = useRef(noop);
  const exit = (cb: () => void) => {
    after.current = cb;
    setExiting(true);
  };
  return (
    <div
      className={exiting ? "fade-out" : "fade-in"}
      onAnimationEnd={() => after.current()}
    >
      <div
        style={{
          opacity: 0.8,
          position: "absolute",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "black",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children(exit)}
      </div>
    </div>
  );
}
