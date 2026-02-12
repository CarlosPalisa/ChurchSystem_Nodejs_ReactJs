// DebugModal.jsx
import { createPortal } from "react-dom";

export default function DebugModal() {
  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(255,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999999,
      }}
    >
      <div style={{ background: "white", padding: 40 }}>
        DEBUG MODAL
      </div>
    </div>,
    document.body
  );
}
