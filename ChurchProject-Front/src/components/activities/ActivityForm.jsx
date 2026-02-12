/**
 * File: ./components/activities/ActivityForm.jsx
            FORMULARIO DE ACTIVIDADES 
*/
import { useState, useEffect } from "react";
import { useModules } from "../../context/ModulesContext";
import { useForm, Controller } from "react-hook-form";
import CustomInput from "../custom/CustomInput";
import CustomSelect from "../custom/CustomSelect";
import SuccessModal from "../custom/CustomSuccessModal";
import ErrorModal from "../custom/CustomErrorModal";
import CustomTextarea from "../custom/CustomTextarea";
import CustomButtonSave from "../custom/CustomButtonSave";
import { people, gender } from "../../utils/helps/activityOptions";



export default function ActivityForm({ editData, clearEdit }) {
  const {
    addActivity,
    editActivity,
    loading,
    fetchServicesChurches,
    servicesChurches,
    error: contextError,
  } = useModules();

  const [success, setSuccess] = useState("");
  const [localError, setLocalError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      people: "",
      gender: "",
      type: "",
    },
  });

  useEffect(() => {
    fetchServicesChurches();
  }, []);

  // ✅ Precargar datos cuando se edita
  useEffect(() => {
    if (editData) {
      setValue("name", editData.name);
      setValue("description", editData.description);
      setValue("people", editData.people);
      setValue("gender", editData.gender);
      setValue("type", editData.type?._id ?? editData.type);
    }
  }, [editData]);

  const serviceOptions = servicesChurches.map((s) => ({
    value: s._id,
    label: s.name,
  }));

  const onSubmit = async (data) => {
    try {
      if (editData) {
        // ✅ UPDATE
        await editActivity(editData._id, data);
        setSuccess("Actividad actualizada correctamente");
        clearEdit();
      } else {
        // ✅ CREATE
        await addActivity(data);
        setSuccess("Actividad creada correctamente");
      }

      reset();
    } catch (err) {
      setLocalError("Hubo un error al guardar la actividad");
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
        open={!!(localError || contextError)}
        message={localError || contextError}
        onClose={() => setLocalError("")}
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 h-full overflow-y-auto pr-1"
      >
        <CustomInput
          label="Nombre"
          {...register("name", { required: "El nombre es obligatorio" })}
          error={errors.name?.message}
        />

        <CustomTextarea
          label="Descripción"
          rows={5}
          {...register("description", {
            required: "La descripción es obligatoria",
          })}
          error={errors.description?.message}
        />

        {/* SELECTS */}
        <Controller
          name="people"
          control={control}
          rules={{ required: "Seleccione tipo/servicio" }}
          render={({ field }) => (
            <CustomSelect
              label="Seleccione publico"
              value={field.value}
              onChange={field.onChange}
              options={people}
              error={errors.type?.message}
            />
          )}
        />
        <Controller
          name="gender"
          control={control}
          rules={{ required: "Seleccione genero" }}
          render={({ field }) => (
            <CustomSelect
              label="Seleccione genero"
              value={field.value}
              onChange={field.onChange}
              options={gender}
              error={errors.type?.message}
            />
          )}
        />
        <Controller
          name="type"
          control={control}
          rules={{ required: "Seleccione tipo/servicio" }}
          render={({ field }) => (
            <CustomSelect
              label="Tipo de actividad"
              value={field.value}
              onChange={field.onChange}
              options={serviceOptions}
              error={errors.type?.message}
            />
          )}
        />

        {/* BOTONES */}
        <div className="flex gap-2">
          <CustomButtonSave loading={loading} />

          {editData && (
            <button
              type="button"
              onClick={() => {
                reset();
                clearEdit();
              }}
              className="px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </>
  );
}
