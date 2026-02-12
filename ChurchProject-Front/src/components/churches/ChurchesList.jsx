
 /* File: ../components/churches/ChurchesList.jsx
 * Listado de iglesias activas
 */

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useChurches } from "../../context/ChurchesContext";
import { useMembers } from "../../context/MemberContext";
import { useModules } from "../../context/ModulesContext";

import { UserPlusIcon, PencilIcon } from "@heroicons/react/24/outline";
import { Delete } from "lucide-react";

import ModalConfirm from "../custom/CustomModalConfirm";

export default function ChurchesList({ onEditChurch }) {
  const { churches, fetchChurches, removeChurch, loading } = useChurches();

  const { fetchMembersLeaders } = useMembers();
  const { fetchEvents, events = [] } = useModules();

  // ✅ Modal confirmación
  const [openConfirm, setOpenConfirm] = useState(false);
  const [selectedChurch, setSelectedChurch] = useState(null);

  // ✅ Leaders state
  const [leadersMembers, setLeadersMembers] = useState([]);

  const navigate = useNavigate();

  // ✅ Cargar iglesias
  useEffect(() => {
    fetchChurches();
  }, []);

  // ✅ Cargar líderes
  useEffect(() => {
    const loadLeaders = async () => {
      try {
        const data = await fetchMembersLeaders();
        setLeadersMembers(data);
      } catch (err) {
        console.error("Error cargando líderes:", err);
      }
    };

    loadLeaders();
  }, []);

  // ✅ Cargar eventos
  useEffect(() => {
    fetchEvents();
  }, []);

  // ✅ Abrir modal eliminar
  const handleDeleteChurch = (church) => {
    setSelectedChurch(church);
    setOpenConfirm(true);
  };

  const handleAddMemberToChurch = (church)=>{
    navigate(`/members?churchId=${church.id}`);

  }

  const handleEditChurch = (church) =>{

  }

  // ✅ Confirmar eliminación
  const confirmDelete = async () => {
    try {
      await removeChurch(selectedChurch.id);

      await fetchChurches();

      setOpenConfirm(false);
      setSelectedChurch(null);
    } catch (error) {
      console.error("Se produjo un error ❌", error);
    }
  };

  return (
    <div>
      <div className="flex justify-center items-start">
        <div className="w-[90vw] h-[75vh] mt-4 bg-white rounded-xl shadow-md p-6 flex flex-col overflow-hidden">
          <h2 className="text-2xl font-bold mb-4 bg-blue-600 text-white text-center p-2">
            Iglesias
          </h2>

          {/* HEADER */}
          <div className="grid grid-cols-7 gap-4 font-bold text-gray-700 mb-3 px-2">
            <p>Iglesia</p>
            <p>Datos</p>
            <p>Servicios</p>
            <p>Eventos</p>
            <p>Departamentos</p>
            <p>Líderes</p>
            <p>Acciones</p>
          </div>

          {/* LISTA */}
          <div className="flex-1 overflow-y-auto">
            {churches.length === 0 ? (
              <p className="text-gray-500 text-center">
                No hay iglesias registradas todavía.
              </p>
            ) : (
              <ul className="space-y-4 list-none p-0">
                {churches.map((church) => {
                  const churchEvents = events.filter(
                    (e) => e.church._id === church.id
                  );                  
                  const churchLeaders = leadersMembers.filter(
                    (m) => m.churchId === church.id
                  );

                  return (
                    <li
                      key={church.id}
                      className="grid grid-cols-7 gap-4 border rounded-lg p-4 shadow-sm items-start"
                    >
                      {/* 1️⃣ NOMBRE */}
                      <div>
                        <h5 className="text-sm font-bold text-blue-800">
                          {church.name}
                        </h5>
                      </div>

                      {/* 2️⃣ DATOS */}
                      <div className="text-sm text-gray-700 space-y-1">
                        <p>
                          <b>Ciudad:</b> {church.town}
                        </p>
                        <p>
                          <b>Contacto:</b> {church.contact}
                        </p>
                        <p>
                          <b>Dirección:</b> {church.adressAnexoChurch}
                        </p>
                        <p>
                          <b>Pastor:</b> {church.pastor?.name} {church.pastor?.lastName}
                        </p>
                      </div>

                      {/* 3️⃣ SERVICIOS */}
                      <div>
                        <ul className="list-disc ml-4 text-sm text-gray-600">
                          {church.services?.length > 0 ? (
                            church.services.map((s) => (
                              <li key={s.id}>{s.name}</li>
                            ))
                          ) : (
                            <li className="italic text-gray-400">
                              Sin servicios
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* 4️⃣ EVENTOS */}
                      <div>
                        {churchEvents.length > 0 ? (
                          <ul className="text-sm text-gray-700 space-y-1">
                            {churchEvents.map((event) => (
                              <li key={event._id}>{event.name}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="italic text-gray-400 text-sm">
                            Sin eventos
                          </p>
                        )}
                      </div>

                      {/* 5️⃣ DEPARTAMENTOS */}
                      <div>
                        <ul className="list-disc ml-4 text-sm text-gray-600">
                          {church.departments?.length > 0 ? (
                            church.departments.map((d) => (
                              <li key={d.id}>{d.name}</li>
                            ))
                          ) : (
                            <li className="italic text-gray-400">
                              Sin departamentos
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* 6️⃣ LÍDERES */}
                      <div>
                        {churchLeaders.length > 0 ? (
                          <ul className="text-sm text-gray-700 space-y-1">
                            {churchLeaders.map((leader) => (
                              <li key={leader._id}>
                                {leader.name} {leader.lastName}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="italic text-gray-400 text-sm">
                            Sin líderes asignados
                          </p>
                        )}
                      </div>

                      {/* 7️⃣ ACCIONES */}
                      <div className="flex gap-2 items-center">
                        <button 
                          className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
                          onClick={() => handleAddMemberToChurch(church)}
                          >
                          <UserPlusIcon className="h-5 w-5" />
                        </button>

                        <button 
                          className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
                          onClick={() => onEditChurch(church)}
                          >
                          <PencilIcon className="h-5 w-5" />
                        </button>

                        <button
                          className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
                          onClick={() => handleDeleteChurch(church)}
                        >
                          <Delete className="h-5 w-5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* MODAL CONFIRM */}
      <ModalConfirm
        open={openConfirm}
        title="Eliminar Iglesia"
        message={`¿Seguro que desea eliminar la iglesia "${selectedChurch?.name}"?`}
        loading={loading}
        onCancel={() => {
          setOpenConfirm(false);
          setSelectedChurch(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

