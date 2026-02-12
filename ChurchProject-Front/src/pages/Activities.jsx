/**
 * File: activityForm.jsx : Fomulario de actividades
 */
import ActivitiesList from "../components/activities/ActivitiesList";
import ActivityForm from "../components/activities/ActivityForm";
import { useModules } from "../context/ModulesContext";
import { useState, useEffect } from "react";

export default function ActivityPage() {
  const { fetchActivities } = useModules();

  const [editActivityData, setEditActivityData] = useState(null);

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <div className="max-w-9xl mx-auto px-2 h-[calc(95vh-6.5rem)]">
      <div className="flex justify-center items-start h-full p-5 mt-5">
        <div className="flex gap-6 h-full w-full">

          {/* FORM */}
          <div className="w-1/5 p-6 bg-white rounded-xl shadow-md h-full overflow-hidden">
            <h2 className="text-xl font-semibold mb-4 bg-blue-700 text-white p-2 text-center">
              {editActivityData ? "Editar Actividad" : "Cargar Actividad"}
            </h2>

            <ActivityForm
              editData={editActivityData}
              clearEdit={() => setEditActivityData(null)}
            />
          </div>

          {/* LIST */}
          <div className="w-4/5 p-6 bg-white rounded-xl shadow-md flex flex-col h-full overflow-hidden">
            <h2 className="text-xl font-semibold mb-4 bg-blue-700 text-white p-2 text-center">
              Actividades
            </h2>

            <div className="flex-1 overflow-y-auto">
              <ActivitiesList
                onEdit={(activity) => setEditActivityData(activity)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

