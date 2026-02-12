import { useState } from "react";
import { useFormContext } from "react-hook-form";

import CustomInput from "../custom/CustomInput.jsx";
import CustomSelect from "../custom/CustomSelect.jsx";
import CustomButtonSave from "../custom/CustomButtonSave.jsx";
import FiltersInputs from "../custom/CustomFiltersInputs.jsx";

import {
  EyeIcon,
  EyeSlashIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";

export default function UserForm({ churches, onSubmit }) {
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useFormContext();

  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const password = watch("password");
  const confirmPass = watch("confirmPass");

  const passwordsMatch = password === confirmPass;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 overflow-y-auto h-full shadow-sm rounded-xl border border-gray-300 p-3"
      autoComplete="off"
    >
      <h2 className="text-xl font-semibold mb-2 bg-blue-700 text-white text-center p-2 rounded-xl">
        CREAR USUARIO (SOLO ADMIN)
      </h2>

      {/* MIEMBRO */}
      <FiltersInputs
        label="Miembro"
        onSubmit={(member) => {
          setValue("member", member?._id);
        }}
      />

      {/* IGLESIA */}
      <CustomSelect
        label="Selecciona iglesia"
        options={churches.map((church) => ({
          value: church._id,
          label: church.name,
        }))}
        {...register("church", { required: "Seleccione una iglesia" })}
        error={errors.church?.message}
      />

      {/* TIPO */}
      <CustomSelect
        label="Tipo de usuario"
        options={[
          { value: "admin", label: "Administrador" },
          { value: "churchPastor", label: "Pastor/Jefe de Anexo" },
          { value: "commonUser", label: "Usuario" },
        ]}
        {...register("type", { required: "Seleccione un tipo" })}
        error={errors.type?.message}
      />

      {/* USERNAME */}
      <CustomInput
        label="Nombre/Alias usuario"
        placeholder="Ej: JuanPal..."
        {...register("userName", {
          required: "Ingrese un nombre de usuario",
        })}
        error={errors.userName?.message}
      />

      {/* PASSWORD */}
      <div className="relative w-full">
      <CustomInput
        label="Contraseña"
        type={showPass ? "text" : "password"}
        {...register("password", {
          required: "Ingrese una contraseña",
          minLength: {
            value: 10,
            message: "Debe tener al menos 10 caracteres",
          },
        })}
        error={errors.password?.message}
      >
        
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPass ? (
              <EyeSlashIcon className="h-5 w-5" />
            ) : (
              <EyeIcon className="h-5 w-5" />
            )}
          </button>
        
      </CustomInput>
      </div>
      {/* CONFIRM PASSWORD */}
      <CustomInput
        label="Repita contraseña"
        type={showConfirmPass ? "text" : "password"}
        {...register("confirmPass", {
          required: "Repita la contraseña",
        })}
      >
        <button
          type="button"
          onClick={() => setShowConfirmPass(!showConfirmPass)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {showConfirmPass ? (
            <EyeSlashIcon className="h-5 w-5" />
          ) : (
            <EyeIcon className="h-5 w-5" />
          )}
        </button>
      </CustomInput>

      {/* VALIDACIÓN MATCH */}
      {password && confirmPass && !passwordsMatch && (
        <p className="text-sm text-red-500">Las contraseñas no coinciden</p>
      )}

      {/* BOTÓN */}
      <CustomButtonSave />
    </form>
  );
}
