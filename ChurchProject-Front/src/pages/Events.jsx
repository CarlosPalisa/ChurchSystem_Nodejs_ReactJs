/**File: ../pages/Events.jsx  E V E N T O S */

import { useState, useEffect } from "react";
import { useModules } from "../context/ModulesContext";
import EventForm from "../components/events/eventForm";
import EventsList from "../components/events/eventsList";
import { Calendar } from "lucide-react";
import Modal from "../core/modal";
import EventDetail from "../components/events/eventDetail";


export default function EventsPage({ eventDetail }) {

    const [openModal, setOpenModal] = useState(false);
    const { events, fetchEvents, loading } = useModules(); 
    const [openDetail, setOpenDetail] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [editEvent, setEditEvent] = useState(null);

    useEffect(() => {
    fetchEvents();
  }, []);

    const handleView = (ev) => {
    setSelectedEvent(ev);
    setOpenDetail(true);
  };
  const handleEdit = (ev) => {
  setEditEvent(ev);     // guardamos el evento
  setOpenModal(true);   // abrimos modal
};


 return (
   <div className="p-6 space-y-6">
     {/* HEADER */}
     <div className="flex justify-between items-center pl-12 pb-6 border-b-4 border-blue-700">
       <h1 className="text-3xl font-bold text-blue-900">Gestión de Eventos</h1>

       {/* BOTÓN NUEVO EVENTO */}
       <button
         onClick={() => setOpenModal(true)}
         className="bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition 
                   w-16 h-12 flex items-center justify-center"
       >
         <Calendar className="w-5 h-5" />
         <span className="ml-1 text-lg font-bold">+</span>
       </button>
     </div>

     {/* LISTA DE EVENTOS */}
     <div className="w-full bg-white p-6 rounded-lg shadow-md flex flex-col">
       <h4 className="bg-blue-600 text-2xl text-white font-bold text-center mb-4 py-2 rounded">
         Próximos eventos
       </h4>

       <div className="flex-1 overflow-y-auto max-h-[60vh]">
         <EventsList
           data={events}
           eventDetail={eventDetail}
           onView={handleView}
           onEdit={handleEdit}
         />
       </div>
     </div>

     {/* MODAL */}
     {openModal && (
       <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
         <div className="bg-white w-[90%] md:w-[800px] rounded-xl shadow-lg p-6 relative">
           {/* BOTÓN CERRAR */}
           <button
             onClick={() => setOpenModal(false)}
             className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
           >
             ✕
           </button>

           {/* TITULO */}
           <h2 className="text-xl font-bold mb-4">
             {editEvent ? "Editar Evento" : "Registrar Nuevo Evento"}
           </h2>

           {/* FORMULARIO */}
           {/* <EventForm editData={editEvent} onSuccess={() => setOpenModal(false);setEditEvent(null); } /> */}
           <EventForm
             editData={editEvent}
             onSuccess={() => {
               setOpenModal(false);
               setEditEvent(null);
             }}
           />
         </div>
       </div>
     )}
     {/* MODAL DETAIL */}
     <Modal open={openDetail} onClose={() => setOpenDetail(false)}>
       <EventDetail event={selectedEvent} />
     </Modal>
   </div>
 );

}
