import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Controller } from "react-hook-form";

import CustomInput from "../custom/CustomInput";
import CustomButtonSave from "../custom/CustomButtonSave";
import CustomTextarea from "../custom/CustomTextarea";
import CustomSelect from "../custom/CustomSelect";

import { gender, people } from "../../utils/helps/activityOptions";


export default function ServiceForm({
  loading,
  onSubmit,
  editData,
  cancelEdit,
}) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      gender: "",
      people: "",
      type: "",
    },
  });
  const mapPeopleToBack = {
    all: "general",
    kids: "niños",
    teens: "adolescentes",
    adultsYoungs: "adultos",
    adultMays: "adultos mayores",
  };

  const mapGenderToBack = {
    mixedGenderGroups: "mixto",
    man: "hombres",
    woman: "mujeres",
  };

  useEffect(() => {
    if (editData) {
      reset({
        name: editData.name || "",
        description: editData.description || "",
        gender: editData.gender || "",
        people: editData.people || "",
      });
    } else {
      reset({
        name: "",
        description: "",
        gender: "",
        people: "",
      });
    }
  }, [editData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <CustomInput
        label="Nombre"
        {...register("name", {
          required: "El nombre es obligatorio",
        })}
        error={errors.name?.message}
      />

      <CustomTextarea
        label="Descripción"
        rows={4}
        {...register("description", {
          required: "La descripción es obligatoria",
        })}
        error={errors.description?.message}
      />

      <Controller
        name="people"
        control={control}
        rules={{ required: "Seleccione un publico" }}
        render={({ field }) => (
          <CustomSelect
            label="Publico"
            value={field.value || ""} // 👈 string
            onChange={(e) => field.onChange(e.target.value)} // 👈 string
            options={people}
            error={errors.people?.message}
          />
        )}
      />

      <Controller
        name="gender"
        control={control}
        rules={{ required: "Seleccione un género" }}
        render={({ field }) => (
          <CustomSelect
            label="Género"
            value={field.value || ""}
            onChange={(e) => field.onChange(e.target.value)}
            options={gender}
            error={errors.gender?.message}
          />
        )}
      />

      <CustomButtonSave loading={loading} />

      {editData && (
        <button
          type="button"
          onClick={cancelEdit}
          className="px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500"
        >
          Cancelar
        </button>
      )}
    </form>
  );
}

