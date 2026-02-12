import { useState } from "react";
import { useModules } from "../context/ModulesContext";

import SuccessModal from "../components/custom/CustomSuccessModal";
import ErrorModal from "../components/custom/CustomErrorModal";
import RoleForm from "../components/roles/RoleForm";
import RolesList from "../components/roles/RolesList";

const RolePage = () => {

  const { editRole, removeRole, fetchRoles } = useModules();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editRoleData, setEditRoleData] = useState(null);

  //EDITAR
  const handleEdit = (role) => {
    setEditRoleData(role);
    fetchRoles()
  };

  // ELIMINAR
  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este rol?")) return;

    try {
      await removeRole(id);
      setSuccess("Rol eliminado correctamente");
      fetchRoles();
    } catch {
      setError("Error al eliminar el rol");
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
       <div className="max-w-7xl mx-auto px-6 h-[calc(85vh-2rem)] py-4">
  <div className="flex gap-6 h-full">

    {/* FORM */}
    <div className="w-1/2 p-6 bg-white rounded-xl shadow-md h-full overflow-hidden">
      <h2 className="text-xl font-semibold mb-4 bg-blue-700 text-white p-2 text-center">
        {editRoleData ? "Editar Rol" : "Crear Rol"}
      </h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {success && <p className="text-green-600 mb-2">{success}</p>}
      <RoleForm 
          editData={editRoleData}
          cancelEdit={() => setEditRoleData(null)}
      />
    </div>

    {/*LISTADO */}
     <div className="w-1/2 p-6 bg-white rounded-xl shadow-md flex flex-col h-full overflow-hidden">
      <h2 className="text-2xl font-semibold mb-4 bg-blue-700 text-white p-2 text-center">Roles</h2>
      <RolesList 
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>

  </div>
</div>

    </>
  );
};

export default RolePage;
