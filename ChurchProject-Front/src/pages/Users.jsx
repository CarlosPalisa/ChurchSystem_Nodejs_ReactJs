import { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";

import UserForm from "../components/users/UsersForm.jsx";

import { useMembers } from "../context/MemberContext.jsx";
import { useUsers } from "../context/UserContext.jsx";
import { useChurches } from "../context/ChurchesContext.jsx";

import SuccessModal from "../components/custom/CustomSuccessModal.jsx";
import ErrorModal from "../components/custom/CustomCheckbox.jsx";


export default function UsersPage() {
  const { fetchMembers } = useMembers();
  const { addUser } = useUsers();
  const { fetchChurches, churches } = useChurches()
  
  const [leadersMembers, setLeadersMembers] =useState([])

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  /* ============================
      REACT HOOK FORM
  ============================ */
  const methods = useForm({
    defaultValues: {
      member: "",
      church: "",
      userName: "",
      password: "",
      confirmPass: "",
      type: "",
    },
  });

  /* ============================
      FETCH MEMBERS + CHURCHES
  ============================ */
  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
     fetchChurches()
  }, []);

  /* ============================
      SUBMIT
  ============================ */
  const onSubmit = async (data) => {
    if (data.password !== data.confirmPass) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (data.password.length < 10) {
      setError("La contraseña debe tener al menos 10 caracteres");
      return;
    }

    try {
      const { confirmPass, ...userData } = data;

      await addUser(userData);

      setSuccess("Usuario registrado correctamente ✅");

      methods.reset();
    } catch (err) {
      console.error(err);
      setError("Hubo un error al guardar el usuario");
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
        open={!!error}
        message={error}
        onClose={() => setError("")}
      />

      <div className="max-w-7xl mx-auto px-6 h-[calc(95vh-6.5rem)]">
        <div className="flex justify-center items-start h-full p-5 mt-16">
          <div className="w-full bg-white rounded-xl shadow-md p-6 h-full overflow-hidden">
            {/* PROVIDER RHF */}
            <FormProvider {...methods}>
              <UserForm churches={churches} onSubmit={onSubmit} />
            </FormProvider>
          </div>
        </div>
      </div>
    </>
  );
}
