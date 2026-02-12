import { Controller, useFormContext } from "react-hook-form";

import CustomInput from "../.././../custom/CustomInput";
import CustomSelect from "../../../custom/CustomSelect";
import CustomCheckbox from "../../../custom/CustomCheckbox";

import { useChurches } from "../../../../context/ChurchesContext"
import { useEffect } from "react";
 
export default function FaithHistorySection( isEdit ) {
  const {
    register,
    watch,
    control,
    formState: { errors },
  } = useFormContext();
  const { fetchChurches, churches } = useChurches()

  const isOtherChurch = watch("isOtherChurch");
  const churchId = watch("churchId");
  const editing = isEdit.isEdit;

  useEffect(() => {
      fetchChurches();
    }, []);
  
    const churchesOptions = churches.map((s) => ({
      value: s._id ?? s.id,
      label: s.name,
    }));
   // console.log(isEdit)
    

  return (
    <>
      <h5 className="text-sm font-bold mb-2">Historial en la Fe</h5>

      <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
        <div>
            <Controller
          name="churchId"
          control={control}
          rules={{ required: "Seleccione Iglesia" }}
          render={({ field }) => (
            <CustomSelect
              label="Iglesia a la asiste"
              disabled={!!churchId && !editing}
              value={field.value}
              onChange={field.onChange}
              options={churchesOptions}
              error={errors.churchId?.message}
            />
          )}
        />
        </div>
        <div>
          

          <CustomSelect
            label="¿Está bautizado?"
            {...register("isBaptized", {
              setValueAs: (v) => v === "true",
            })}
            options={[
              { value: "true", label: "Sí" },
              { value: "false", label: "No" },
            ]}
          />
        </div>

        <div className="flex items-center">
          <Controller
            name="isOtherChurch"
            render={({ field }) => (
              <CustomCheckbox
                label="¿Viene de otra Iglesia?"
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                //  {...register("isOtherChurch")}
              />
            )}
          />
        </div>

        <div>
          <CustomInput
            label="Nombre de la Iglesia"
            disabled={!isOtherChurch}
            {...register("otherChurchName", {
              required: isOtherChurch
                ? "El nombre de la iglesia es obligatorio"
                : false,
            })}
          />
          {errors.otherChurchName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.otherChurchName.message}
            </p>
          )}
        </div>

        <div>
          <CustomInput
            label="Dirección"
            disabled={!isOtherChurch}
            {...register("otherChurchAddress")}
          />
        </div>

        <div>
          <CustomInput
            label="Ciudad"
            disabled={!isOtherChurch}
            {...register("otherChurchCity")}
          />
        </div>

        <div>
          <CustomInput
            label="Provincia"
            disabled={!isOtherChurch}
            {...register("otherChurchProvince")}
          />
        </div>

        <div>
          <CustomInput
            label="Nombre del Pastor"
            disabled={!isOtherChurch}
            {...register("otherChurchPastor")}
          />
        </div>
      </div>
    </>
  );
}

