/**
 * File: ../components/activities/ActivityList.jsc : LISTADO DE ACTIVIDADES
 */
import { useEffect } from "react";
import { useModules } from "../../context/ModulesContext";
import { getLabelFromOptions } from "../../utils/helps/getLabel";
import { people, gender } from "../../utils/helps/activityOptions";
import { mapGenderToBack, mapPeopleToBack } from "../../utils/helps/traductorModules";
import { Edit, Delete } from "lucide-react";

export default function ActivitiesList({ onEdit }) {
  const { activities, fetchActivities, removeActivity } = useModules();

  useEffect(() => {
    fetchActivities();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que desea eliminar esta actividad?")) return;
    await removeActivity(id);
  };

  return (
    <table className="min-w-full border rounded-lg">
      <thead className="bg-blue-700 text-white">
        <tr>
          <th className="px-4 py-2 text-left">Nombre</th>
          <th className="px-4 py-2 text-left">Descripción</th>
          <th className="px-4 py-2 text-left">Publico</th>
          <th className="px-4 py-2 text-left">Genero</th>
          <th className="px-4 py-2 text-left">Tipo</th>
          <th className="px-4 py-2 text-left">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {activities.map((act) => (
          <tr key={act._id} className="border-t">
            <td className="px-4 py-2">{act.name}</td>
            <td className="px-4 py-2">{act.description}</td>
            <td className="px-4 py-2">{mapPeopleToBack[act.people]}</td>
            <td className="px-4 py-2">{mapGenderToBack[act.gender]}</td>
            <td className="px-4 py-2">{act.type?.name}</td>

            <td className="px-4 py-2">
              <div className="flex gap-2">

                {/* EDIT */}
                <button
                  onClick={() => onEdit(act)}
                  className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600"
                >
                  <Edit className="w-5 h-5" />
                </button>

                {/* DELETE */}
                <button
                  onClick={() => handleDelete(act._id)}
                  className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                >
                  <Delete className="w-5 h-5" />
                </button>

              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
