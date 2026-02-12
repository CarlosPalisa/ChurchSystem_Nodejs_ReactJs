import { Edit, Delete } from "lucide-react";
import { mapPeopleToBack, mapGenderToBack} from "../../utils/helps/traductorModules"

export default function ServicesList({ data, onEdit, onDelete }) {
 
  return (
    <table className="w-full mt-4 border rounded-lg overflow-hidden">
      <thead className="bg-blue-700 text-white">
        <tr>
          <th className="p-2 text-left">Nombre</th>
          <th className="p-2 text-left">Descripción</th>
          <th className="p-2 text-left">Público</th>
          <th className="p-2 text-left">Género</th>
          <th className="p-2 text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {data.map((service) => (
          <tr
            key={service._id}
            className="border-t hover:bg-gray-50"
          >
            <td className="p-2">{service.name}</td>
            <td className="p-2">{service.description}</td>
            <td className="p-2">{mapPeopleToBack[service.people]}</td>
            <td className="p-2">{mapGenderToBack[service.gender]}</td>

            <td className="p-2 text-center">
              <div className="flex gap-2 justify-center">

                {/* EDIT */}
                <button
                  onClick={() => onEdit(service)}
                  className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition"
                >
                  <Edit className="w-5 h-5" />
                </button>

                {/* DELETE */}
                <button
                  onClick={() => onDelete(service._id)}
                  className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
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
