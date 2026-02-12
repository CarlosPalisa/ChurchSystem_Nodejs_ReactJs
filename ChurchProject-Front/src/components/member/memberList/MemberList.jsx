import { useState, useEffect } from "react";
import { useMembers } from "../../../context/MemberContext";

import ModalConfirm from "../../../components/custom/CustomModalConfirm";

import { Edit, Delete } from "lucide-react";

export default function MembersList({ onEdit, filterSelected }) {
  const [openConfirm, setOpenConfirm] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const { members, fetchMembers, loading, removeMember, editMember } =
    useMembers();

  useEffect(() => {
    fetchMembers();
  }, []);

  if (loading) return <p>Cargando...</p>;

  const calculateAge = (birthDate) => {
    if (!birthDate) return "";
    const birth = new Date(birthDate);
    const diff = Date.now() - birth.getTime();
    const age = new Date(diff).getUTCFullYear() - 1970;
    return age;
  };
  function formatDate(dateString) {
    const date = new Date(dateString);

    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();

    return `${day}-${month}-${year}`;
  }

  //   const filteredMembers = members.filter((filterSelected) => {
  //     if (!filterSelected) return true;

  //     const searchableText = `
  //       ${filterSelected.name}
  //       ${filterSelected.lastName}
  //       ${filterSelected.dni}
  //       ${filterSelected.birthPlace}
  //       ${filterSelected.membership}
  //       ${filterSelected.phone}
  //     `.toLowerCase();

  //     return searchableText.includes(globalFilter.toLowerCase());
  //   });
  const filteredMembers = members.filter((member) => {
    if (!filterSelected) return true;
    return member._id === filterSelected.id;
  });

  if (loading) return <p className="p-6">Cargando miembros...</p>;

  const handleDelete = (member) => {
    setSelectedMember(member); 
    setOpenConfirm(true); 
  };
  
  return (
    <>
      <div className="flex justify-center items-start">
        <div className="w-[90vw] h-[70vh] mt-4 bg-white rounded-xl shadow-md p-6 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex bg-blue-600 items-center justify-center text-white">
            <h2 className="text-xl font-bold my-2">Miembros</h2>
          </div>

          {/* Contenedor con scroll */}
          <div className="flex-1 overflow-y-auto mt-2 text-sm">
            <table className="min-w-full bg-white border-separate border-spacing-0">
              {/* Encabezados fijos */}
              <thead className="bg-blue-600 text-white sticky top-0 z-10">
                <tr className="border-x-4 border-white-500">
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">
                    Nombre y apellido
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">
                    Fecha de alta
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">DNI</th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">Edad</th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">
                    Ciudad de origen
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">Estado</th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">
                    Dirección
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">
                    Teléfono
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">
                    Es bautizado
                  </th>
                  <th className="px-4 py-2 sticky top-0 bg-blue-600">
                    Observaciones
                  </th>
                  <th
                    className="px-4 py-2 sticky top-0 bg-blue-600"
                    colSpan={2}
                  >
                    Acciones
                  </th>
                </tr>
              </thead>

              {/* Body con scroll */}
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member._id} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-4">
                      {member.name} {member.lastName}
                    </td>
                    <td className="py-2 px-4">
                      {formatDate(member.createdAt)}
                    </td>
                    <td className="py-2 px-4">{member.dni}</td>
                    <td className="py-2 px-4">
                      {calculateAge(member.birthDate)}
                    </td>
                    <td className="py-2 px-4">{member.birthPlace}</td>
                    <td className="py-2 px-4">
                      {member.membership === "active"
                        ? "Activo"
                        : member.membership === "passive"
                          ? "Pasivo"
                          : "A prueba"}
                    </td>
                    <td className="py-2 px-4">
                      {member.adressStreet} {member.adressNumber}{" "}
                      {member.adressNeverhood} {member.adressFlat}{" "}
                      {member.adressNumDpto}
                    </td>
                    <td className="py-2 px-4">{member.phone}</td>
                    <td className="py-2 px-4">
                      {member.isBaptized === true
                        ? "Sí"
                        : member.isBaptized === false
                          ? "No"
                          : "En curso"}
                    </td>
                    <td className="py-2 px-4">{member.notes}</td>
                    <td className="py-2 px-4 space-x-2">
                      <button
                        className="bg-green-500 text-white px-2 py-1 rounded-xl hover:bg-gray-600"
                        onClick={() => {
                          onEdit(member);
                        }}
                      >
                        <Edit />
                      </button>
                      <button
                        className="bg-red-500 text-white px-2 py-1 rounded-xl hover:bg-gray-600"
                        onClick={() => handleDelete(member)}
                      >
                        <Delete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <ModalConfirm
        open={openConfirm}
        title="Eliminar Miembro"
        message={`¿Seguro que desea eliminar al miembro "${selectedMember?.name} ${selectedMember?.lastName}"?`}
        loading={loading}
        onCancel={() => {
          setOpenConfirm(false);
          setSelectedMember(null);
        }}
        onConfirm={async () => {
          try {
            await removeMember(selectedMember._id ?? selectedMember.id);
            setOpenConfirm(false);
            setSelectedMember(null);
            await fetchMembers();
          } catch (error) {
            console.log("Error eliminando miembro:", error);
          }
        }}
      />
    </>
  );
}
