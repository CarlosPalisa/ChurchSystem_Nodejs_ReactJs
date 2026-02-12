import { useFormContext } from "react-hook-form";
import CustomInput from "../../../custom/CustomInput";

export default function AddressSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <h6 className="text-sm font-bold mb-2">Dirección</h6>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="col-span-2">
          <CustomInput
            label="Calle"
            {...register("adressStreet", {
              required: "La calle es obligatoria",
            })}
          />
          {errors.adressStreet && (
            <p className="text-red-500 text-sm mt-1">
              {errors.adressStreet.message}
            </p>
          )}
        </div>

        <div>
          <CustomInput
            label="Número"
            type="number"
            {...register("adressNumber")}
          />
        </div>

        <div>
          <CustomInput
            label="Barrio"
            {...register("adressNeverhood")}
          />
        </div>

        <div>
          <CustomInput
            label="Piso"
            type="number"
            {...register("adressFlat")}
          />
        </div>

        <div>
          <CustomInput
            label="Dpto / Puerta"
            {...register("adressNumDpto")}
          />
        </div>
      </div>
    </>
  );
}

