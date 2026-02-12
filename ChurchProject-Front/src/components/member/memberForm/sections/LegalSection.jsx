import { useFormContext, Controller } from "react-hook-form";
import CustomCheckbox from "../../../custom/CustomCheckbox";
import CustomTextarea from "../../../custom/CustomTextarea";

export default function LegalSection() {
  const {
    register,
    watch,
    formState: { errors },
    control
  } = useFormContext();

  const aceptTerm = watch("aceptTerm");

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <CustomTextarea
        label="Notas adicionales"
        rows={5}
        placeholder="Escribe aquí comentarios u observaciones..."
        {...register("notes")}
        error={errors.notes}
      />
      <div>
        <Controller
          name="aceptTerm"
          control={control}
          rules={{ required: "Debes aceptar los términos" }}
          render={({ field }) => (
            <CustomCheckbox
              label="Acepto los términos y condiciones"
              checked={field.value}
              onChange={(e) => field.onChange(e.target.checked)}
            />
          )}
        />
      </div>
    </div>
  );
}

