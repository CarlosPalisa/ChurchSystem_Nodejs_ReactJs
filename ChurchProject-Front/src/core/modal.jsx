import { createPortal } from "react-dom";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-black/50">
      
      {/* CONTENEDOR CENTRADO REAL */}
      <div
        className="
          fixed
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          bg-white rounded-xl shadow-xl
          w-full max-w-md
          p-6 text-center
        "
      >
        {children}

        <button
          onClick={onClose}
          className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          OK
        </button>
      </div>
    </div>,
    document.body
  );
}

