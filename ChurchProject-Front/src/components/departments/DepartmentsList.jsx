
/**
 *  File: ./components/departments/DepartmensList.jsx 
 *  Listado de departamnetos
 */
import { Edit, Delete } from "lucide-react";

export default function DepartmentsList({ data, onEdit, onDelete }) {
  return (
    <table className="w-full mt-4 border rounded-lg overflow-hidden">
      <thead className="bg-blue-700 text-white">
        <tr>
          <th className="p-2 text-left">Nombre</th>
          <th className="p-2 text-left">Descripción</th>
          <th className="p-2 text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {data.map((dep) => (
          <tr key={dep._id} className="border-t hover:bg-gray-50">
            <td className="p-2">{dep.name}</td>
            <td className="p-2">{dep.description}</td>

            {/* BOTONES */}
            <td className="p-2 text-center">
              <div className="flex gap-2 justify-center">

                {/* EDIT */}
                <button
                  onClick={() => onEdit(dep)}
                  className="bg-green-500 text-white p-2 rounded-lg flex items-center justify-center hover:bg-green-600 transition"
                >
                  <Edit className="w-5 h-5" />
                </button>

                {/* DELETE */}
                <button
                  onClick={() => onDelete(dep._id)}
                  className="bg-red-500 text-white p-2 rounded-lg flex items-center justify-center hover:bg-red-600 transition"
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
