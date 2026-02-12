import { useEffect, useState } from "react";
import { useModules } from "../context/ModulesContext";

import ServiceForm from "../components/servicesChurches/ServicesForm";
import ServicesList from "../components/servicesChurches/ServicesList";

import SuccessModal from "../components/custom/CustomSuccessModal";
import ErrorModal from "../components/custom/CustomErrorModal";

export default function ServicesChurchesPage() {
  const {
    fetchServicesChurches,
    addServiceChurch,
    editServiceChurch,
    removeServiceChurch,
    servicesChurches,
    loading,
  } = useModules();

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // ✅ Estado edición
  const [editServiceData, setEditServiceData] = useState(null);

  useEffect(() => {
    fetchServicesChurches();
  }, []);

  // ✅ Crear o Editar
  const handleSubmit = async (data) => {
    try {
      if (editServiceData) {
        await editServiceChurch(editServiceData._id, data);
        setSuccessMsg("Servicio actualizado correctamente");
        setEditServiceData(null);
      } else {
        await addServiceChurch(data);
        setSuccessMsg("Servicio creado correctamente");
      }

      await fetchServicesChurches();
    } catch {
      setErrorMsg("Hubo un error al guardar el servicio");
    }
  };

  // ✅ Eliminar
  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que desea eliminar este servicio?")) return;

    try {
      await removeServiceChurch(id);
      setSuccessMsg("Servicio eliminado correctamente");
      await fetchServicesChurches();
    } catch {
      setErrorMsg("Hubo un error al eliminar el servicio");
    }
  };
 

  return (
    <>
      <SuccessModal
        open={!!successMsg}
        message={successMsg}
        onClose={() => setSuccessMsg("")}
      />

      <ErrorModal
        open={!!errorMsg}
        message={errorMsg}
        onClose={() => setErrorMsg("")}
      />

      <div className="max-w-6xl mx-auto px-6 h-[calc(95vh-6.5rem)]">
        <div className="flex justify-center items-start h-full p-5 mt-5">
          <div className="flex gap-6 h-full w-full">

            {/* FORM */}
            <div className="w-1/3 p-6 bg-white rounded-xl shadow-md h-full overflow-hidden">
              <h2 className="text-xl font-semibold mb-2 bg-blue-700 text-white p-2 text-center rounded-xl shadow">
                {editServiceData ? "Editar Servicio" : "Crear Servicio"}
              </h2>

              <ServiceForm
                loading={loading}
                onSubmit={handleSubmit}
                editData={editServiceData}
                cancelEdit={() => setEditServiceData(null)}
              />
            </div>

            {/* LIST */}
            <div className="w-2/3 p-6 bg-white rounded-xl shadow-md h-full overflow-hidden">
              <h2 className="text-xl font-semibold mb-2 bg-blue-700 text-white p-2 text-center rounded-xl shadow">
                Servicios Iglesia
              </h2>

              <ServicesList
                data={servicesChurches}
                onEdit={(s) => setEditServiceData(s)}
                onDelete={handleDelete}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
