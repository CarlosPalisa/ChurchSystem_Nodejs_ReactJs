/**
 *  File: ./components/departments/DepartmensForm.jsx 
 *  Formulario de carga de departamnetos
 */
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CustomInput from "../custom/CustomInput";
import CustomTextarea from "../custom/CustomTextarea";
import CustomButtonSave from "../custom/CustomButtonSave";

export default function DepartmentForm({
  loading,
  onSubmit,
  editData,
  cancelEdit,
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
    },
  });

  // ✅ Precargar datos cuando edita
  useEffect(() => {
    if (editData) {
      setValue("name", editData.name);
      setValue("description", editData.description);
    }
  }, [editData]);

  const submit = async (data) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="bg-white p-1 rounded-xl shadow space-y-4 mt-4"
    >
      <CustomInput
        label="Nombre"
        {...register("name", {
          required: "El nombre es obligatorio",
        })}
        error={errors.name?.message}
      />

      <CustomTextarea
        label="Descripción"
        placeholder="Breve detalle del departamento"
        rows={5}
        {...register("description", {
          required: "La descripción es obligatoria",
        })}
        error={errors.description?.message}
      />

      {/* BOTONES */}
      <div className="flex gap-2">
        <CustomButtonSave loading={loading} />

        {editData && (
          <button
            type="button"
            onClick={() => {
              reset();
              cancelEdit();
            }}
            className="px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500 transition"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
