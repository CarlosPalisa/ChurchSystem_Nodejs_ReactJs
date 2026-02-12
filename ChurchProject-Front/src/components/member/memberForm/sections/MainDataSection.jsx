import { useFormContext } from "react-hook-form";

import CustomInput from "../../../custom/CustomInput";
import CustomSelect from "../../../custom/CustomSelect";

import { mainDataFields, memberCivilState, memberShip } from "../fieldsConfig";

export default function MainDataSection() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <>
      <h5 className="text-sm font-bold">Datos principales</h5>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {mainDataFields.map((field) => (
          <div key={field.name}>
            <CustomInput
              label={field.label}
              type={field.type || "text"}
              {...register(field.name, {
                required: `${field.label} es obligatorio`,
              })}
            />
            {errors[field.name] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[field.name].message}
              </p>
            )}
          </div>
        ))}
        <CustomSelect
          label="Estado Civil"
          {...register("memberCivilState", { required: true })}
          options={memberCivilState} 
        />
        <CustomSelect
          label="Estado en la iglesia"
          {...register("membership", { required: true })}
          options={memberShip} 
        />
      </div>
    </>
  );
}
