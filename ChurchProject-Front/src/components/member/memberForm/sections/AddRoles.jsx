import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { useModules } from "../../../../context/ModulesContext"; // o donde esté
import { X } from "lucide-react";

export default function AddRoles() {
  const { register, setValue, watch } = useFormContext();

  const { fetchRoles } = useModules();

  const [rolesList, setRolesList] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");

  // roles actuales del form
  const roles = watch("roles") || [];

  // traer roles desde backend
  useEffect(() => {
    const loadRoles = async () => {
      try {
        const data = await fetchRoles();
        setRolesList(data);
      } catch (error) {
        console.error("Error cargando roles:", error);
      }
    };

    loadRoles();
  }, []);

  // agregar rol al array
  const handleAddRole = () => {
    if (!selectedRole) return;

    // evitar duplicados
    if (roles.includes(selectedRole)) return;

    const updatedRoles = [...roles, selectedRole];

    setValue("roles", updatedRoles);

    setSelectedRole("");
  };

  // eliminar rol
  const handleRemoveRole = (roleToRemove) => {
    const updatedRoles = roles.filter((r) => r !== roleToRemove);
    setValue("roles", updatedRoles);
  };

  return (
    <div className="border rounded-xl p-4 bg-gray-50 space-y-3">
      <h3 className="font-semibold text-lg">Roles del miembro</h3>

      {/* Select */}
      <div className="flex gap-2 items-center">
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="w-full border px-3 py-2 rounded-lg"
        >
          <option value="">Seleccionar rol...</option>

          {rolesList.map((role) => (
            <option key={role._id} value={role.name}>
              {role.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleAddRole}
          className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-800"
        >
          Agregar
        </button>
      </div>

      {/* Roles agregados */}
      {roles.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {roles.map((role) => (
            <span
              key={role}
              className="flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full"
            >
              {role}

              <button
                type="button"
                onClick={() => handleRemoveRole(role)}
              >
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Hidden input para RHF */}
      <input type="hidden" {...register("roles")} />
    </div>
  );
}

