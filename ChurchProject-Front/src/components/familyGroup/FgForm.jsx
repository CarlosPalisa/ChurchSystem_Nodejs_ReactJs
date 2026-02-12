/**
 * File: ../components/familyGroup/FgForm.jsx
 *     FORMULARIO DE LOS GRUPOS FAMILIARES
*/

import { useEffect, useMemo, useState } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";

import CustomSelect from "../custom/CustomSelect";
import SuccessModal from "../custom/CustomSuccessModal";
import ErrorModal from "../custom/CustomErrorModal";
import CustomButtonSave from "../custom/CustomButtonSave";

import { useMembers } from "../../context/MemberContext";
import { useModules } from "../../context/ModulesContext";

import { UserPlus, Baby  } from "lucide-react";




export default function FgForm() {
  const { members, fetchMembers, loading } = useMembers();
  const { addFamily, error: contextError } = useModules();

  const [showUp18, setShowUp18] = useState(false);
  const [success, setSuccess] = useState("");
  const [localError, setLocalError] = useState("");

  /* =======================
     RHF Setup
  ======================= */
  const {
    control,
    handleSubmit,
    watch,
    reset,
    setValue,
  } = useForm({
    defaultValues: {
      father: "",
      mother: "",
      childrenUp18: [],
      childrenUnder18: [],
    },
  });

  /* =======================
     Hijos menores FieldArray
  ======================= */
  const { fields, append, remove } = useFieldArray({
    control,
    name: "childrenUnder18",
  });

  /* =======================
     Load Members
  ======================= */
  useEffect(() => {
    if (!members.length) fetchMembers();
  }, []);

  /* =======================
     Helpers
  ======================= */
  const isAdult = (m) => {
    const birth = new Date(m.birthDate);
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();
    const diff = today.getMonth() - birth.getMonth();

    if (diff < 0 || (diff === 0 && today.getDate() < birth.getDate())) age--;

    return age >= 18;
  };

  /* =======================
     Options Adults
  ======================= */
  const adultOptions = useMemo(() => {
    return members
      .filter(isAdult)
      .map((m) => ({
        value: m._id,
        label: `${m.lastName} ${m.name}`,
      }));
  }, [members]);

  /* =======================
     Watch Values
  ======================= */
  const father = watch("father");
  const mother = watch("mother");
  const childrenUp18 = watch("childrenUp18");

  /* =======================
     Selected IDs (No repetir)
  ======================= */
  const selectedIds = useMemo(() => {
    return new Set([father, mother, ...childrenUp18].filter(Boolean));
  }, [father, mother, childrenUp18]);

  /* =======================
     Filter Options
  ======================= */
  const availableOptions = adultOptions.filter(
    (opt) => !selectedIds.has(opt.value)
  );

  /* =======================
     Add Child Up18
  ======================= */
  const addChildUp18 = (id) => {
    if (!id) return;

    // Agregar sin duplicados
    const updated = [...childrenUp18, id];

    setValue("childrenUp18", updated);
  };

  /* =======================
     Remove Child Up18
  ======================= */
  const removeChildUp18 = (id) => {
    const updated = childrenUp18.filter((c) => c !== id);
    setValue("childrenUp18", updated);
  };

  /* =======================
     Submit
  ======================= */
  const onSubmit = async (data) => {
    try {
      await addFamily(data);
      setSuccess("El grupo familiar se cargó correctamente");
      reset();
      console.log("Grupo Familiar:", data);
    alert("Grupo familiar guardado!");
    } catch (err) {
      setLocalError("Hubo un error al guardar la actividad");
    }
    // console.log("Grupo Familiar:", data);
    // alert("Grupo familiar guardado!");
    // addFamily(data);
    // reset();
  };

  if (loading) return <p>Cargando miembros...</p>;

  return (
    <>
      {/* MODALES */}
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
      className="w-1/3 max-w-lg p-6 bg-white rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-2xl font-bold mb-4 text-center bg-blue-700 p-3 text-white rounded-xl">
        Cargar Grupo Familiar
      </h2>

      {/* =======================
          PADRE
      ======================= */}
      <Controller
        name="father"
        control={control}
        render={({ field }) => (
          <CustomSelect
            label="Padre / Jefe"
            value={field.value}
            onChange={field.onChange}
            options={adultOptions.filter(
              (o) => o.value === field.value || !selectedIds.has(o.value)
            )}
          />
        )}
      />

      {/* =======================
          MADRE
      ======================= */}
      <Controller
        name="mother"
        control={control}
        render={({ field }) => (
          <CustomSelect
            label="Madre"
            value={field.value}
            onChange={field.onChange}
            options={adultOptions.filter(
              (o) => o.value === field.value || !selectedIds.has(o.value)
            )}
          />
        )}
      />

      {/* =======================
          HIJOS MAYORES BOTÓN
      ======================= */}
      <button
        type="button"
        onClick={() => setShowUp18(true)}
        className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
      >
        <div className="flex"><UserPlus className="w-8 h-5" />+18</div>
      </button>

      {/* =======================
          SELECT HIJO MAYOR
      ======================= */}
      {showUp18 && (
        <div className="space-y-2 border p-3 rounded">
          <CustomSelect
            label="Seleccionar hijo mayor"
            value=""
            options={availableOptions}
            onChange={(e) => {
              addChildUp18(e.target.value);
            }}
          />

          {/* Lista acumulada */}
          <div className="space-y-1">
            {childrenUp18.map((id) => {
              const member = adultOptions.find((m) => m.value === id);

              return (
                <div
                  key={id}
                  className="flex justify-between items-center bg-gray-100 px-2 py-1 rounded"
                >
                  <span>{member?.label}</span>

                  <button
                    type="button"
                    onClick={() => removeChildUp18(id)}
                    className="text-red-500 font-bold"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>

          {/* Botón cerrar */}
          <button
            type="button"
            onClick={() => setShowUp18(false)}
            className="text-sm text-gray-500 underline"
          >
            Cerrar selección
          </button>
        </div>
      )}

      {/* =======================
          HIJOS MENORES
      ======================= */}
      <div className="space-y-2">
        <h3 className="font-semibold">Hijos menores (-18)</h3>

        {fields.map((child, index) => (
          <div
            key={child.id}
            className="flex gap-2 items-center border p-2 rounded"
          >
            <Controller
              name={`childrenUnder18.${index}.name`}
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  placeholder="Nombre"
                  className="border p-1 rounded w-full"
                />
              )}
            />

            <Controller
              name={`childrenUnder18.${index}.age`}
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="number"
                  placeholder="Edad"
                  className="border p-1 rounded w-20"
                />
              )}
            />

            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-500 font-bold"
            >
              ✕
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ name: "", age: "" })}
          className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
        >
           <div className="flex"><Baby className="w-8 h-5" />-18</div>
        </button>
      </div>

      {/* =======================s
          SUBMIT
      ======================= */}
        <CustomButtonSave loading={ loading }/>
    </form>
    </>
     
  );
}

