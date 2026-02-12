import { useForm } from "react-hook-form";
import { useModules } from "../../context/ModulesContext";
import { useState, useEffect } from "react";

import CustomInput from "../custom/CustomInput";
import CustomTextarea from "../custom/CustomTextarea";
import SuccessModal from "../custom/CustomSuccessModal";
import ErrorModal from "../custom/CustomErrorModal";
import CustomButtonSave from "../custom/CustomButtonSave"


export default function RoleForm({ editData, cancelEdit }) {

  const { addRole, editRole, fetchRoles } = useModules();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      hierarchy:""

    },
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editData) {
      reset({
        name: editData.name,
        description: editData.description,
        hierarchy: editData.hierarchy,
      });
    } else {
      reset({
        name: "",
        description: "",
        hierarchy: "",
      });
    }
  }, [editData]);

  const onSubmit = async (data) => {
    setSuccess("");
    setError("");

    try {
      if (editData) {
        await editRole(editData._id, data);
        setSuccess("Rol actualizado correctamente");
        cancelEdit();
      } else {
        await addRole(data);
        setSuccess("Rol creado correctamente");
      }

      fetchRoles();
      reset();
    } catch (err) {
      setError(err.message || "Error al guardar el rol");
    }
  };

  return (
    <>
      <SuccessModal
        open={!!success}
        message={success}
        onClose={() => setSuccess("")}
      />

      <ErrorModal
        open={!!error}
        message={error}
        onClose={() => setError("")}
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex flex-row gap-2">
          <div className="basis-3/4">
             <CustomInput
          label="Nombre"
          placeholder="Ej: Pastor..."
          {...register("name", {
            required: "El nombre es obligatorio",
          })}
          error={errors.name?.message}
        />        
          </div>
          <div className="basis-1/4">
            <CustomInput
          label="Jerarquia"
          type="number"
          placeholder="1..,2...,etc"
          {...register("hierarchy", {
            required: "Introduzca jerarquia",
          })}
          error={errors.name?.message}
        />
          </div>

        </div>
       

        <CustomTextarea
          label="Descripción"
          placeholder="Breve detalle de las responsabilidades"
          rows={5}
          {...register("description", {
            required: "La descripción es obligatoria",
          })}
          error={errors.description?.message}
        />
        <CustomButtonSave loading = { isSubmitting }/>
          {editData && (
        <button
            type="button"
            onClick={cancelEdit}
            className="px-4 py-2 rounded-lg bg-gray-400 text-white"
          >
            Cancelar edición
        </button>
        )}

      </form>
    </>
  );
}
