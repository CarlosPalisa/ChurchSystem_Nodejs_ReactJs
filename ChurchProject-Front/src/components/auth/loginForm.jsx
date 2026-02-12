import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

import CustomInput from "../custom/CustomInput";
import CustomButtonSave from "../custom/CustomButtonSave";

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      userName: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      await login(data);
      navigate("/home");
    } catch (error) {
      alert(error.message || "Credenciales inválidas");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

      <CustomInput
        label="Usuario"
        {...register("userName", {
          required: "Usuario obligatorio",
        })}
        error={errors.userName?.message}
      />

      <CustomInput
        label="Contraseña"
        type="password"
        {...register("password", {
          required: "Contraseña obligatoria",
        })}
        error={errors.password?.message}
      />

      <CustomButtonSave loading={isSubmitting}>
        Iniciar sesión
      </CustomButtonSave>
    </form>
  );
}
