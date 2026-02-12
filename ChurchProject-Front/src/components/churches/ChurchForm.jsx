/**
 * File: ../componets/churches/ChurchForm.jsx
    Formulario de carga de las iglesias
*/
import { useEffect, useState } from "react";
import { useForm, FormProvider, Controller } from "react-hook-form";

import CustomInput from "../custom/CustomInput";
import CustomSelect from "../custom/CustomSelect"
import CustomCheckSelect from "../custom/CustomCheckSelect";
import CustomButtonSave from "../custom/CustomButtonSave";

import { useModules } from "../../context/ModulesContext";
import { useChurches } from "../../context/ChurchesContext";
import { useMembers } from "../../context/MemberContext";

export default function ChurchForm({ 
  editData, isEdit, onSuccess, onError }) {

  const {
    departments,
    fetchDepartments,

    activities,
    fetchActivities,

    servicesChurches,
    fetchServicesChurches,
  } = useModules();

  const { addChurch, editChurch, fetchChurches } = useChurches();
  const { fetchMembersChurchesPastors, pastorsMembers} = useMembers();

  console.log(pastorsMembers)

  const methods = useForm({
    defaultValues: {
      name: "",
      town: "",
      pastor: "",
      adressAnexoChurch: "",
      contact: "",
      departments: [],
      activities: [],
      services: [],
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = methods;

  useEffect(() => {
    fetchDepartments();
    fetchActivities();
    fetchServicesChurches();
    fetchMembersChurchesPastors();
  }, []);

  useEffect(() => {
  if (isEdit && editData) {
    reset({
      name: editData.name,
      town: editData.town,
      pastor: editData.pastor,
      adressAnexoChurch: editData.adressAnexoChurch,
      contact: editData.contact,

      // departamentos y servicios vienen como array de objetos
      departments: editData.departments?.map((d) => d.id) || [],
      services: editData.services?.map((s) => s.id) || [],
    });
  }
}, [editData, isEdit, reset]);


  const departmentOptions = departments.map((d) => ({
    value: d._id,
    label: d.name,
  }));

  const pastorsOptions = pastorsMembers.map((pastor) => ({
    value: pastor._id,
    label: `${pastor.name} ${pastor.lastName}`

  }));

  const servicesOptions = servicesChurches.map((s) => ({
    value: s._id,
    label: s.name,
  }));

const onSubmit = async (data) => {
  try {
    if (isEdit) {
      await editChurch(editData.id, data);

      onSuccess?.("Iglesia actualizada correctamente ✅");
    } else {
      await addChurch(data);

      onSuccess?.("Iglesia creada correctamente ✅");
    }

    reset();
    await fetchChurches();
  } catch (error) {
    console.error("Error:", error);

    onError?.(
      error.response?.data?.message || "Error al guardar iglesia ❌"
    );
  }
};
console.log("opciones", pastorsOptions)
pastorsOptions



  return (
    <>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CustomInput
              label="Nombre"
              {...register("name", { required: "El nombre es obligatorio" })}
              error={errors.name?.message}
            />

            <CustomInput
              label="Localidad"
              {...register("town", { required: "La localidad es obligatoria" })}
              error={errors.town?.message}
            />

            {/* <CustomInput
              label="Pastor"
              {...register("pastor", { required: "El pastor es obligatorio" })}
              error={errors.pastor?.message}
            /> */}
            <Controller
            name="pastor"
            control={control}
            rules={{ required: "Seleccione pastor principal" }}
            render={({ field }) => (
              <CustomSelect
                label="Pastor"
                value={field.value}
                onChange={field.onChange}
                options={pastorsOptions}
                error={errors.activity?.message}
              />
            )}
          />

            <CustomInput
              label="Dirección"
              {...register("adressAnexoChurch", {
                required: "La dirección es obligatoria",
              })}
              error={errors.adressAnexoChurch?.message}
            />

            <CustomInput
              label="Contacto"
              {...register("contact", {
                required: "Debe declarar un contacto",
              })}
              error={errors.contact?.message}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Controller
              name="departments"
              control={control}
              render={({ field }) => (
                <CustomCheckSelect
                  label="Departamentos"
                  options={departmentOptions}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />

            <Controller
              name="services"
              control={control}
              render={({ field }) => (
                <CustomCheckSelect
                  label="Servicios"
                  options={servicesOptions}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />

            {/* <Controller
              name="activities"
              control={control}
              render={({ field }) => (
                <CustomCheckSelect
                  label="Actividades"
                  options={activityOptions}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            /> */}
          </div>

          <div className="flex justify-center">
            <CustomButtonSave 
              text= {isEdit ? "Actualizar Iglesia" : "Guardar Iglesia"}
            />
          </div>
        </form>
      </FormProvider>
    </>
  );
}
