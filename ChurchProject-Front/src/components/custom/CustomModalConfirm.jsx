import { Trash2, X } from "lucide-react";

export default function ModalConfirm({
  open,
  title = "Confirmar acción",
  message = "¿Está seguro que desea continuar?",
  onCancel,
  onConfirm,
  loading = false,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">{title}</h2>

          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <p className="text-gray-700 mb-6">{message}</p>

        {/* FOOTER */}
        <div className="flex justify-end gap-3">

          {/* CANCEL */}
          <button
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 rounded-lg border border-gray-300
                       hover:bg-gray-100 transition"
          >
            Cancelar
          </button>

          {/* CONFIRM */}
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg
                       bg-red-600 text-white hover:bg-red-700 transition
                       disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            {loading ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}

