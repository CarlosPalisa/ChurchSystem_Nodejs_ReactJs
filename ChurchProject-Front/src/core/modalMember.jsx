export default function ModalMember({ open, onClose, children }) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      
      <div
        className="
          bg-white rounded-xl shadow-lg
          text-sm 
          w-[95%] h-[80%]
          p-8 relative
          overflow-y-auto
        "
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-6 text-gray-600 text-3xl font-bold"
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
}


