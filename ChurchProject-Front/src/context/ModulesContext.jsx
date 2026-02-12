/**
 * File: modulesContex.jsx M O D U L E S
 */
import { createContext, useContext, useState } from "react";
import { createActivity, getAllActivity, getActivityById, updateActivity, deleteActivity } from "../services/activityService";
import { createChurch,  getAllChurch } from "../services/churchService"
import { createDepartment, getAllDepartments, updateDepartment, deleteDepartment } from "../services/departmentService"
import { createEvent, getAllEvents, updateEvent } from "../services/eventService"
import { createFamilyGroup, getAllFamilyGroups } from "../services/familyGroupService"
import { createServiceChurches, getAllServicesChurches, deleteServiceChurches, updateServiceChurches} from "../services/servicesChurchService"
import { createRole, getAllRoles, updateRole, deleteRole } from "../services/rolesServices";
import {  getDepartmentsWithChurches } from "../services/churchService";


const ModulesContext = createContext(null);

export const useModules = () => {
  const context = useContext(ModulesContext);
  if (!context) {
    throw new Error("useMembers debe usarse dentro de MembersProvider");
  }
  return context;
};

export const ModulesProvider = ({ children }) => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activities, setActivities] = useState([]);
  const [servicesChurches, setServicesChurches] = useState([]);
  const [events, setEvents] = useState([])
  const [churches, setChurches] = useState([]);
  const [departments, setDepartments] = useState([]);
   const [departmentsByChurch, setDepartmentsByChurch] = useState([]);
  const [roles, setRoles] = useState([]);
  const [success, setSuccess] = useState("");
  //const [error, setError] = useState("");



  // Helper genérico
  const handleRequest = async (requestFn) => {
    try {
      setLoading(true);
      setError(null);
      return await requestFn();
    } catch (err) {
      setError(err.message || "Error inesperado");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ===== Activities =====
  const addActivity = (data) =>
  handleRequest(async () => {
    const created = await createActivity(data);
    await fetchActivities(); 
    return created;
  });


  const fetchActivities = () =>
  handleRequest(async () => {
    const data = await getAllActivity();
    setActivities(data);   
    return data;
  });


  const fetchActivityById = (id) =>
    handleRequest(() => getActivityById(id));

  const editActivity = (id, updatedData) =>
  handleRequest(async () => {
    const updatedActivity = await updateActivity(id, updatedData);

    setActivities((prev) =>
      prev.map((act) => (act._id === id ? updatedActivity : act))
    );

    return updatedActivity;
  });

  const removeActivity = (id) =>
  handleRequest(async () => {
    await deleteActivity(id);

    setActivities((prev) =>
      prev.filter((act) => act._id !== id)
    );

    return id;
  });



  // ===== Churches =====
  const addChurch = (data) =>
    handleRequest(() => createChurch(data));

  const fetchChurches = () =>
  handleRequest(async () => {
    const data = await getAllChurch();
    setChurches(data);
    return data;
  });

  // ===== Departments =====

  const addDepartment = (data) =>
  handleRequest(async () => {
    const created = await createDepartment(data);
    setDepartments((prev) => [created, ...prev]);
    return created;
  });


  const fetchDepartments = () =>
  handleRequest(async () => {
    const data = await getAllDepartments();
    setDepartments(data);
    return data;
  });

  const fetchDepartmentsByChurch = ()=>
    handleRequest(async () => {
      const data = await getDepartmentsWithChurches(); 
      setDepartmentsByChurch(data)
      return data;
    })  

  const editDepartment = (id, updatedData) =>
  handleRequest(async () => {
    const updatedDepartment = await updateDepartment(id, updatedData);

    setDepartments((prev) =>
      prev.map((dep) => (dep._id === id ? updatedDepartment : dep))
    );

    return updatedDepartment;
  });

  const removeDepartment = (id) =>
  handleRequest(async () => {
    await deleteDepartment(id);

    setDepartments((prev) =>
      prev.filter((dep) => dep._id !== id)
    );

    return id;
  });


  // ===== Events =====
  const addEvent = async (data) =>{
    const newEvent = await handleRequest(() => 
      createEvent(data)
  );
    if(newEvent) {
      setEvents((prev) => [newEvent, ...prev])
    }
    return newEvent
  }    

  const fetchEvents = async () =>{
    const data = await handleRequest(() => 
      getAllEvents()
  );
  if(data) {
    setEvents(data)
  }
  return data
  }

  const editEvent = async (id, data) => {
  const updatedEvent = await handleRequest(() =>
    updateEvent(id, data)
  );

  if (updatedEvent) {
    // 🔥 Reemplazar evento editado en el estado local
    setEvents((prev) =>
      prev.map((ev) =>
        ev._id === id || ev.id === id ? updatedEvent : ev
      )
    );
  }

  return updatedEvent;
};


    

  // // ===== Family Groups =====
  // const addFamilyGroup = (data) =>
  //   handleRequest(() => createFamilyGroup(data));

  // const fetchFamilyGroups = () =>
  //   handleRequest(() => getAllFamilyGroups());

  // ===== Services Churches =====

  const addServiceChurch = async (data) => {
    const newService = await handleRequest(() =>
      createServiceChurches(data)
    );
    if (newService) {
      setServicesChurches((prev) => [newService, ...prev]);
    }

    return newService;
  };
   const fetchServicesChurches = async () => {
    const services = await handleRequest(() =>
      getAllServicesChurches()
    );

    if (services) {
      setServicesChurches(services);
    }

    return services;
  };
  const editServiceChurch = (id, updatedData) =>
  handleRequest(async () => {
    const updatedService = await updateServiceChurches(id, updatedData);

    setServicesChurches((prev) =>
      prev.map((srv) => (srv._id === id ? updatedService : srv))
    );

    return updatedService;
  });
  const removeServiceChurch = (id) =>
  handleRequest(async () => {
    await deleteServiceChurches(id);

    setServicesChurches((prev) =>
      prev.filter((srv) => srv._id !== id)
    );

    return id;
  });





  // ===== Roles =====
   const fetchRoles = async () => {
    const roles = await handleRequest(() =>
      getAllRoles()
    );
    if (roles) {
      setRoles(roles);
    }
    return roles;
  };

  const addRole = async (data) => {
    const newRole = await handleRequest(() =>
      createRole(data)
    );
    if (newRole) {
      setRoles((prev) => [newRole, ...prev]);
    }

    return newRole;
  };
   const editRole = (id, updatedData) =>
  handleRequest(async () => {
    const updatedRole = await updateRole(id, updatedData);

    setRoles((prev) =>
      prev.map((rol) => (rol._id === id ? updatedRole : rol))
    );

    return updatedRole;
  });

  const removeRole = (id) =>
  handleRequest(async () => {
    await deleteRole(id);

    setRoles((prev) =>
      prev.filter((rol) => rol._id !== id)
    );

    return id;
  });


  // ====== FamilyGroups ======
  const [familyGroup, setFamilyGroup] = useState();

  const fetchFamilies = async () => {
    const fg = await handleRequest(() =>
      getAllFamilyGroups()
    );
    if (fg) {
      setFamilyGroup(fg);
    }
    return roles;
  };

  const addFamily = async (data) => {
    const newFg = await handleRequest(() =>
      createFamilyGroup(data)
    );
    if (newFg) {
      setFamilyGroup((prev) => [newFg, ...prev]);
    }
    return newFg;
  };

  return (
    <ModulesContext.Provider
      value={{
        loading,
        error,

        // Activities
        activities,
        addActivity,
        fetchActivities,
        fetchActivityById,
        editActivity,
        removeActivity,

        // Churches
        churches,
        addChurch,
        fetchChurches,

        // Departments
        departments,
        departmentsByChurch,
        addDepartment,
        fetchDepartments,
        fetchDepartmentsByChurch,
        editDepartment,
        removeDepartment,

        // Events
        addEvent,
        fetchEvents,
        events,
        editEvent,

        // Services Churches
        addServiceChurch,
        fetchServicesChurches,
        servicesChurches,
        editServiceChurch,
        removeServiceChurch,

        //Roles
        addRole,
        fetchRoles,
        roles,
        editRole,
        removeRole,

        //FamilyGroups
        addFamily,
        fetchFamilies,
        familyGroup

      }}
    >
      {children}
    </ModulesContext.Provider>
  );
};