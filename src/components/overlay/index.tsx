import { createModal, type OverlayTemplate } from "../modals";
import "./index.css";

import { useRef, useState } from "react";

function noop() {}

export const Overlay: OverlayTemplate = ({ children }) => {
  const [exiting, setExiting] = useState(false);
  const onExitRef = useRef(noop);
  const exit = (onExit: () => void) => {
    onExitRef.current = onExit;
    setExiting(true);
  };
  return (
    <div
      className={exiting ? "fade-out" : "fade-in"}
      onAnimationEnd={() => onExitRef.current()}
    >
      <div className="full overlay" />
      <div className="full centered">{children(exit)}</div>
    </div>
  );
};

export const createOverlay = createModal(Overlay);
