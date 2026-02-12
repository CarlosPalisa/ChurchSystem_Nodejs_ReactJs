import { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import MembersList from "../components/member/memberList/MemberList";
import MemberForm from "../components/member/memberForm/MemberForm";
import ModalMember from "../core/modalMember";

import SuccessModal from "../components/custom/CustomSuccessModal";
import ErrorModal from "../components/custom/CustomErrorModal";
import FiltersInputs from "../components/custom/CustomFiltersInputs";

import { useMembers } from "../context/MemberContext";

import { UserPlus } from "lucide-react";

export default function MembersPage() {
  
  const [openModal, setOpenModal] = useState(false);
  const [editMember, setEditMember] = useState(null);
  const [globalFilter, setGlobalFilter] = useState("");
  const [churchFromUrl, setChurchFromUrl] = useState(false)
  const { addMember, edMember, patchRolesMember } = useMembers();
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  const churchIdFromUrl = searchParams.get("churchId");
  const navigate = useNavigate();


  const methods = useForm({
    defaultValues: {
      name: "",
      lastName: "",
      dni: "",
      phone: "",
      birthPlace: "",
      birthDate: "",
      job: "",
      email: "",
      memberCivilState: "",
      membership: "",
      adressStreet: "",
      adressNumber: "",
      adressNeverhood: "",
      adressFlat: "",
      adressNumDpto: "",
      isBaptized: "",
      isOtherChurch: false,
      notes: "",
      aceptTerm: false,
      churchId:'',
      roles: []
    },
  });
useEffect(() => {
  if (churchIdFromUrl) {
    
    setChurchFromUrl(true)
    setEditMember(null);

    methods.reset({
      name: "",
      lastName: "",
      dni: "",
      phone: "",
      birthPlace: "",
      birthDate: "",
      job: "",
      email: "",
      memberCivilState: "",
      membership: "",
      adressStreet: "",
      adressNumber: "",
      adressNeverhood: "",
      adressFlat: "",
      adressNumDpto: "",
      isBaptized: "",
      isOtherChurch: false,
      notes: "",
      aceptTerm: false,

      // ✅ Iglesia ya cargada
      churchId: churchIdFromUrl,

      roles: [],
    });

    setOpenModal(true);
    navigate("/members", { replace: true });
  }
}, [churchIdFromUrl]);

  // ✅ Crear nuevo
  const handleCreate = () => {
    setEditMember(null);
    methods.reset({
      name: "",
      lastName: "",
      dni: "",
      phone: "",
      birthPlace: "",
      birthDate: "",
      job: "",
      email: "",
      memberCivilState: "",
      membership: "",
      adressStreet: "",
      adressNumber: "",
      adressNeverhood: "",
      adressFlat: "",
      adressNumDpto: "",
      isBaptized: "",
      isOtherChurch: false,
      notes: "",
      aceptTerm: false,
      churchId: "",
      roles: [],
    }); // limpio form
    setOpenModal(true);
  };

  // ✅ Editar existente
  const handleEdit = (member) => {
    setEditMember(member);
    methods.reset({
      ...member,
      birthDate: member.birthDate
      ? member.birthDate.split("T")[0]
      :"",
    });
    setOpenModal(true);
  };
  
  const onSubmit = async (data) => {
  try {
    if (editMember) {
      await edMember(editMember._id, data);

      if (data.roles && data.roles.length > 0) {
        await patchRolesMember(editMember._id, data.roles);
      }

      setSuccess("Miembro actualizado correctamente!");
    } else {

      await addMember(data);

      setSuccess("Miembro cargado correctamente!");
    }

    setOpenModal(false);
    methods.reset();
    setEditMember(null);

  } catch (error) {
    console.error(error);

    if (editMember) {
      setError("Hubo un error al modificar el miembro");
    } else {
      setError("Hubo un error al guardar el miembro");
    }
  }
};

  return (
    <FormProvider {...methods}>
      {/* MODALES */}
            <SuccessModal
              open={!!success}
              message={success}
              onClose={() => {setSuccess(""); methods.reset()}}//setSuccess("")}
            />
            <ErrorModal
              open={!!error}
              message={error}
              onClose={() => setError("")}
            />

      <div className="p-6">
        <div className="p-6">
            <FiltersInputs onSubmit={setGlobalFilter} />
        </div>

        {/* Botón agregar */}
        <div className="flex justify-end px-6">
          <button
            onClick={handleCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
          >
            <UserPlus />
          </button>
        </div>

        {/* Lista */}
        <MembersList onEdit={handleEdit} filterSelected = {globalFilter} />

        {/* Modal */}
        <ModalMember open={openModal} onClose={() =>{
          setOpenModal(false)
          setEditMember(null);
          methods.reset();
        } 
            }>
          <MemberForm
            onSubmit={onSubmit}
            isEdit={!!editMember}
            editData={editMember}
          />
        </ModalMember>
      </div>
    </FormProvider>
  );
}
