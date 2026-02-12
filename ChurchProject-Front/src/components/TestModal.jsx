import { createPortal } from "react-dom";

export default function TestModal({ open }) {
  if (!open) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        zIndex: 999999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "24px",
          borderRadius: "12px",
          width: "300px",
          textAlign: "center",
        }}
      >
        <h2>MODAL TEST</h2>
        <p>Debe estar EXACTAMENTE centrado</p>
      </div>
    </div>,
    document.body
  );
}
