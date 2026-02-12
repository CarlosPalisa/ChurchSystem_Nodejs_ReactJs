import {
  CalendarDays,
  Clock,
  MapPin,
  Share2,
  Church,
  Tag,
} from "lucide-react";

import { formatDate } from "../../utils/helps/formatDate";

export default function EventDetail({ event }) {
  if (!event) return null;

  const handleShare = () => {
    const text = `📌 Evento: ${event.name}
📅 Fecha: ${formatDate(event.dateInit)}
⏰ Hora: ${event.hoursOfInit}
📍 Lugar: ${event.location}
🏛 Iglesia: ${event.church?.name}

🙌 Te esperamos!`;

    navigator.clipboard.writeText(text);
    alert("📋 Evento copiado para compartir!");
  };

  return (
    <div className="rounded-xl overflow-hidden">
      {/* HEADER */}
      <div className="bg-blue-700 text-white p-6 text-center">
        <h2 className="text-2xl font-bold">{event.name}</h2>
        <p className="text-sm opacity-90 mt-1">
          Invitación especial
        </p>
      </div>

      {/* BODY */}
      <div className="p-6 space-y-4 text-gray-800 text-sm">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-blue-600" />
          <p>
            <b>Fecha:</b> {formatDate(event.dateInit)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-600" />
          <p>
            <b>Hora:</b> {event.hoursOfInit}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-600" />
          <p>
            <b>Lugar:</b> {event.location}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Tag className="w-5 h-5 text-blue-600" />
          <p>
            <b>Actividad:</b> {event.activity?.name || "Sin actividad"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Church className="w-5 h-5 text-blue-600" />
          <p>
            <b>Organiza:</b> {event.church?.name || "Sin iglesia"}
          </p>
        </div>

        {/* SHARE */}
        <div className="pt-4 flex justify-center">
          <button
            onClick={handleShare}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-800"
          >
            <Share2 className="w-4 h-4" />
            Compartir
          </button>
        </div>
      </div>
    </div>
  );
}

