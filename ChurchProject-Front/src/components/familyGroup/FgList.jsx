import { useEffect } from "react";
import { Edit, Delete } from "lucide-react";
import { useModules } from "../../context/ModulesContext";
import { useMembers } from "../../context/MemberContext";

export default function FgList() {
  const { fetchFamilies, familyGroup } = useModules();
  const { fetchMembers, members } = useMembers();

  useEffect(() => {
    fetchFamilies();
    fetchMembers();
  }, []);

  const getFullName = (id) => {
    if (!id) return "No asignado";

    const member = members.find((m) => m._id === id || m.id === id);

    return member ? `${member.name} ${member.lastName}` : "Cargando...";
  };

  const memberExists = (id) => members.some((m) => m._id === id || m.id === id);

  return (
    <div className="flex-1 overflow-y-auto">
      <ul className="space-y-4 list-none p-0">
        {familyGroup
          ?.filter(
            (family) =>
              memberExists(family.father) && memberExists(family.mother),
          )
          .map((family) => (
            <li
              key={family._id}
              className="border rounded-lg p-4 shadow-sm flex justify-between items-center"
            >
              {/* INFO DEL GRUPO */}
              <div>
                <h3 className="text-lg font-semibold">
                  Padre: {getFullName(family.father)}
                </h3>

                <p className="text-gray-600">
                  Madre: {getFullName(family.mother)}
                </p>

                <p className="text-gray-600">
                  Hijos menores: {family.childrenUnder18?.length ?? 0}
                </p>

                <p className="text-gray-600">
                  Hijos mayores: {family.childrenUp18?.length ?? 0}
                </p>
              </div>

              {/* BOTONES */}
              <div className="flex gap-2">
                {/* EDITAR */}
                <button
                  className="bg-green-500 text-white p-2 rounded-lg flex items-center justify-center hover:bg-green-600 transition"
                  title="Editar grupo familiar"
                >
                  <Edit className="w-5 h-5" />
                </button>

                {/* ELIMINAR */}
                <button
                  className="bg-red-500 text-white p-2 rounded-lg flex items-center justify-center hover:bg-red-600 transition"
                  title="Eliminar grupo familiar"
                >
                  <Delete className="w-5 h-5" />
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}
