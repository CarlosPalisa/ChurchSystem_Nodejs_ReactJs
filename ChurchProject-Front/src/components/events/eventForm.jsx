/**File: ../components/Events.jsx 
 * Formulario de eventos
 */
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Controller } from "react-hook-form";

import { useModules } from "../../context/ModulesContext";
import { useChurches } from "../../context/ChurchesContext";

import SuccessModal from "../custom/CustomSuccessModal";
import ErrorModal from "../custom/CustomErrorModal";
import CustomInput from "../custom/CustomInput";
import CustomSelect from "../custom/CustomSelect";
import CustomCheckbox from "../custom/CustomCheckbox";
import CustomButtonSave from "../custom/CustomButtonSave";

import { calculateDuration } from "../../utils/helps/calculateDuration";

export default function EventForm({ editData, onSuccess }) {
  const {
    addEvent,
    fetchEvents,
    fetchActivities,
    loading,
    editEvent,
    error: contextError,
  } = useModules();

  const { fetchChurches } = useChurches();

  const [success, setSuccess] = useState("");
  const [localError, setLocalError] = useState("");

  const [churches, setChurches] = useState([]);
  const [activities, setActivities] = useState([]);

  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      church: "",
      location: "",
      activity: "",
      dateInit: "",
      dateEnd: "",
      hoursOfInit: "",
      hoursOfEnd: "",
      duration: "",
      isADay: false,
    },
  });

  useEffect(() => {
  if (editData) {
    reset({
      name: editData.name,
      church: editData.church?._id ?? editData.church,
      location: editData.location,
      activity: editData.activity?._id ?? editData.activity,
      dateInit: editData.dateInit?.slice(0, 10),
      dateEnd: editData.dateEnd?.slice(0, 10),
      hoursOfInit: editData.hoursOfInit,
      hoursOfEnd: editData.hoursOfEnd,
      duration: editData.duration,
      isADay: editData.isADay,
    });
  }
}, [editData, reset]);


  const isEdit = !!editData;

  const watchIsADay = watch("isADay");
  const watchStart = watch("hoursOfInit");
  const watchEnd = watch("hoursOfEnd");

  useEffect(() => {
    const duration = calculateDuration(watchStart, watchEnd);
    setValue("duration", duration);
  }, [watchStart, watchEnd, setValue]);

  useEffect(() => {
    if (watchIsADay) {
      setValue("dateEnd", "");
    }
  }, [watchIsADay, setValue]);

  useEffect(() => {
    const loadData = async () => {
      const churchesData = await fetchChurches();
      const activitiesData = await fetchActivities();
      await fetchEvents();

      setChurches(churchesData || []);
      setActivities(activitiesData || []);
    };

    loadData();
  }, []);

  const onSubmit = async (data) => {
  try {
    if (isEdit) {
      await editEvent(editData._id, data);
      setSuccess("Evento actualizado correctamente");
    } else {
      await addEvent(data);
      setSuccess("Evento creado correctamente");
    }
    reset();
  } catch (err) {
    setLocalError("Hubo un error al guardar el evento");
    console.log("ERROR REAL:", err);
  console.log("RESPONSE:", err.response);
  }
};


  return (
    <>
      <SuccessModal
        open={!!success}
        message={success}
        onClose={() => {
          setSuccess("");
          onSuccess?.();
        }}
      />

      <ErrorModal
        open={!!(localError || contextError)}
        message={localError || contextError}
        onClose={() => setLocalError("")}
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-4 gap-4">
          <CustomInput
            label="Nombre del evento"
            {...register("name", { required: "Campo obligatorio" })}
            error={errors.name?.message}
          />
          <Controller
            name="church"
            control={control}
            rules={{ required: "Seleccione una iglesia" }}
            render={({ field }) => (
              <CustomSelect
                label="Iglesia organizadora"
                value={field.value}
                onChange={field.onChange}
                options={churches.map((c) => ({
                  value: c._id ?? c.id,
                  label: c.name,
                }))}
                error={errors.church?.message}
              />
            )}
          />
          <CustomInput
            label="Dirección"
            {...register("location", { required: "Campo obligatorio" })}
            error={errors.location?.message}
          />
          <Controller
            name="activity"
            control={control}
            rules={{ required: "Seleccione una actividad" }}
            render={({ field }) => (
              <CustomSelect
                label="Actividad"
                value={field.value}
                onChange={field.onChange}
                options={activities.map((a) => ({
                  value: a._id,
                  label: a.name,
                }))}
                error={errors.activity?.message}
              />
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Controller
            name="isADay"
            control={control}
            render={({ field }) => (
              <CustomCheckbox
                label="En el día"
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            )}
          />

          <CustomInput
            label={watchIsADay ? "Fecha del evento" : "Fecha inicio"}
            type="date"
            {...register("dateInit", { required: "Campo obligatorio" })}
          />

          {!watchIsADay && (
            <CustomInput
              label="Fecha fin"
              type="date"
              {...register("dateEnd")}
            />
          )}

          <CustomInput label="Desde" type="time" {...register("hoursOfInit")} />

          <CustomInput label="Hasta" type="time" {...register("hoursOfEnd")} />

          <CustomInput label="Duración" disabled {...register("duration")} />
        </div>
        <div className="flex justify-center">
          <CustomButtonSave loading={loading} />
        </div>
      </form>
    </>
  );
}

