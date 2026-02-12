import { Edit, Eye } from "lucide-react"
import { formatDate } from "../../utils/helps/formatDate"

export default function EventsList({ data = [], eventDetail, onView, onEdit }) 
 {
  return (
    <table className="min-w-full bg-white border border-gray-200 rounded-lg text-[12px]">
      <thead className="bg-blue-600 text-white sticky top-0">
        <tr>
          <th className="py-2 px-4 text-left">Nombre del evento</th>
          <th className="py-2 px-4 text-left">Inicia</th>
          <th className="py-2 px-4 text-left">Hora</th>
          <th className="py-2 px-4 text-left">Finaliza</th>
          <th className="py-2 px-4 text-left">Hora</th>
          <th className="py-2 px-4 text-left">Lugar</th>
          <th className="py-2 px-4 text-left">Actividad</th>
          <th className="py-2 px-4 text-left">Organizador</th>
          <th className="py-2 px-4 text-left">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {data.map((event) => (
          <tr
            key={event.id ?? event._id}
            className="border-t hover:bg-gray-100"
          >
            <td className="py-2 px-4">{event.name}</td>
            <td className="py-2 px-4">{formatDate(event.dateInit)}</td>
            <td className="py-2 px-4">{event.hoursOfInit}</td>
            <td className="py-2 px-4">{formatDate(event.dateEnd) || 'N/A'}</td>
            <td className="py-2 px-4">{event.hoursOfEnd || 'N/A'}</td>
            <td className="py-2 px-4">{event.location}</td>
            <td className="py-2 px-4">{event.activity?.name}</td>
            <td className="py-2 px-4">{event.church?.name}</td>
            <td className="py-2 px-4 text-left">
              <div className="gap-2">
                <button
                onClick={() => onView(event)}
                className="bg-indigo-500 text-white px-2 py-1 rounded-lg hover:bg-indigo-700 transition m-2"
              >
                <div className="flex" title="Agregar iglesia">
                  <Eye className="w-5 h-5"/>
                </div>
              </button>
              <button
                  onClick={() => onEdit(event)}
                  className="bg-green-600 text-white px-2 py-1 rounded-lg hover:bg-green-700 transition"
                >
                  <div className="flex">
                    <Edit className="w-5 h-5" />
                  </div>
                </button>

              </div>
              
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
