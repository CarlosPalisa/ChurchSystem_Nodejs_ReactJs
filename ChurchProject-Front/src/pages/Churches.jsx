/**
 * File: ../pages/Churches.jsx  
 * container de churches
 */
import { useState } from "react";

import ChurchesList from "../components/churches/ChurchesList";
import ChurchForm from "../components/churches/ChurchForm";
import { Church } from "lucide-react";
import SuccessModal from "../components/custom/CustomSuccessModal";
import ErrorModal from "../components/custom/CustomErrorModal";

export default function ChurchesPage() {
  
  const [openModal, setOpenModal] = useState(false);
  const [editChurch, setEditChurch] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // cuando aprieto editar desde la lista
  const handleEditChurch = (church) => {
  setEditChurch(church);
  setOpenModal(true); 
};


  // cuando termino o cancelo edición
  const clearEdit = () => {
    setEditChurch(null);
  };


  return (
    <div className="p-6 space-y-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-center pl-12 pb-1 mb-1 mt-1 border-b-4 border-blue-700 ">
        <h1 className="text-3xl font-bold text-blue-900">
          Gestión de Iglesias
        </h1>

        {/* BOTÓN ADD */}
        <button
          onClick={() => setOpenModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          <div className="flex" title="Agregar iglesia">
            <Church /> +
          </div>
        </button>
      </div>

      {/* LISTA */}
      <ChurchesList onEditChurch={handleEditChurch} />

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white w-[90%] md:w-[600px] rounded-xl shadow-lg p-6 relative">
            {/* BOTÓN CERRAR */}
            <button
              onClick={() => {
                setOpenModal(false);
                clearEdit();
              }}
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
            >
              ✕
            </button>

            {/* TITULO */}
            <h2 className="text-xl font-bold mb-4">
              {editChurch ? "Editar Iglesia" : "Registrar Nueva Iglesia"}
            </h2>

            {/* FORMULARIO */}
            <ChurchForm
              editData={editChurch}
              isEdit={!!editChurch}
              onSuccess={(msg) => {
                setSuccessMsg(msg);
                setOpenModal(false);
                clearEdit();
              }}
              onError={(msg) => setErrorMsg(msg)}
            />
          </div>
        </div>
      )}
      <SuccessModal
        open={!!successMsg}
        message={successMsg}
        onClose={() => setSuccessMsg("")}
      />
      <ErrorModal
        open={!!errorMsg}
        message={errorMsg}
        onClose={() => setErrorMsg("")}
      />
    </div>
  );
}

