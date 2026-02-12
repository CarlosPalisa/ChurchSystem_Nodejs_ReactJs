import { useEffect, useState } from "react";
import { useModules } from "../context/ModulesContext";
import DepartmentForm from "../components/departments/DepartmentForm";
import DepartmentsList from "../components/departments/DepartmentsList";
import SuccessModal from "../components/custom/CustomSuccessModal";
import ErrorModal from "../components/custom/CustomErrorModal";

export default function DepartmentsPage() {
  const {
    fetchChurches,
    fetchDepartments,
    fetchDepartmentsByChurch,
    departmentsByChurch,
    addDepartment,
    editDepartment,
    removeDepartment,
    churches,
    departments,
    loading,
    error,
  } = useModules();

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // ✅ Estado edición
  const [editDepartmentData, setEditDepartmentData] = useState(null);

  useEffect(() => {
    fetchChurches();
    fetchDepartments();
    fetchDepartmentsByChurch();
  }, []);

  // ✅ Crear o Editar
  const handleSubmit = async (data) => {
    try {
      if (editDepartmentData) {
        // UPDATE
        await editDepartment(editDepartmentData._id, data);
        setSuccessMsg("Departamento actualizado correctamente");
        setEditDepartmentData(null);
      } else {
        // CREATE
        await addDepartment(data);
        setSuccessMsg("Departamento creado correctamente");
      }

      await fetchDepartments();
    } catch {
      setErrorMsg("Hubo un error al guardar el departamento");
    }
  };

  // ✅ Eliminar
  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que desea eliminar este departamento?")) return;

    try {
      await removeDepartment(id);
      setSuccessMsg("Departamento eliminado correctamente");
      await fetchDepartments();
    } catch {
      setErrorMsg("Hubo un error al eliminar el departamento");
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

      <div className="max-w-7xl mx-auto px-6 h-[calc(95vh-6.5rem)]">
        <div className="flex justify-center items-start h-full p-5 mt-5">
          <div className="flex gap-6 h-full w-full rounded-xl shadow">

            {/* FORM */}
            <div className="w-1/3 p-6 bg-white rounded-xl shadow-md h-full overflow-hidden">
              <h2 className="text-xl font-semibold mb-2 bg-blue-700 text-white p-2 text-center rounded-xl shadow">
                {editDepartmentData
                  ? "Editar Departamento"
                  : "Crear Departamento"}
              </h2>

              <DepartmentForm
                loading={loading}
                onSubmit={handleSubmit}
                editData={editDepartmentData}
                cancelEdit={() => setEditDepartmentData(null)}
              />
            </div>

            {/* LIST */}
            <div className="w-2/3 bg-white rounded-xl shadow-md h-full overflow-hidden p-4">
              <h2 className="text-xl font-semibold mb-2 bg-blue-700 text-white p-2 text-center rounded-xl shadow">
                Departamentos
              </h2>

              <DepartmentsList
                data={departments}
                onEdit={(dep) => setEditDepartmentData(dep)}
                onDelete={handleDelete}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
