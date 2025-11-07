import { createModal, type OverlayTemplate } from "../modals";
import "./index.css";

import { useRef, useState } from "react";

const noop = () => {};

export const Overlay: OverlayTemplate = ({ children }) => {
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
      <div className="full overlay" />
      <div className="full centered">{children(exit)}</div>
    </div>
  );
};

export const createOverlay = createModal(Overlay);
