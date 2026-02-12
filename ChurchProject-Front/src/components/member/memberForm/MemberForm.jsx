import MainDataSection from "./sections/MainDataSection";
import AddressSection from "./sections/AddressSection";
import FaithHistorySection from "./sections/FaithHistorySection";
import LegalSection from "./sections/LegalSection";

import { useFormContext } from "react-hook-form";
import { useEffect } from "react";
import { Save } from "lucide-react";

import AddRoles from "./sections/AddRoles";

export default function MemberForm({ onSubmit, isEdit, editData }) {

  const { handleSubmit, watch, reset } = useFormContext();
  const aceptTerm = watch("aceptTerm");

  useEffect(() => {
    if (isEdit && editData) {
      reset({
        ...editData,
        churchId: editData.church?._id ?? editData.churchId ?? "",
        birthDate: editData.birthDate
          ? editData.birthDate.split("T")[0]
          : "",
      });
    }
  }, [editData, isEdit, reset]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">
        {isEdit ? "Editar Miembro" : "Crear Miembro"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <MainDataSection />
        <AddressSection />
        <FaithHistorySection isEdit={!!isEdit} />
        {isEdit && (
          <AddRoles />
        )}
        <LegalSection />
       

        <div className="flex flex-col items-center gap-4 mt-6">
          <button
            type="submit"
            disabled={!aceptTerm}
            className="
          flex items-center gap-2
          px-4 py-2 rounded text-white
          bg-blue-600 hover:bg-blue-700
          disabled:bg-blue-300
          disabled:cursor-not-allowed
        "
          >
            Guardar
            <Save className="h-5 w-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
