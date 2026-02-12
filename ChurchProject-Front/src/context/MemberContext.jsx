import { createContext, useContext, useState } from "react";
import {
  getAllMembers,
  getMemberById,
  getMemberBySearch,
  getMembersLeaders,
  getMembersChurchesPastors, 
  patchMemberRoles,
  createMember,
  updateMember,
  deleteMember,
} from "../services/membersService";

const MembersContext = createContext(null);

// ✅ Hook personalizado
export const useMembers = () => {
  const context = useContext(MembersContext);
  if (!context) {
    throw new Error("useMembers debe usarse dentro de MembersProvider");
  }
  return context;
};

// ✅ Provider
export const MembersProvider = ({ children }) => {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [leadersMembers, setLeadersMembers] = useState([]);
  const [pastorsMembers, setPastorsMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 GET ALL
  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllMembers();
      setMembers(data);
      return data;
    } catch (err) {
      setError(err.message || "Error al obtener miembros");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 🔹 GET BY ID
  const fetchMemberById = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMemberById(id);
      setSelectedMember(data);
      return data;
    } catch (err) {
      setError(err.message || "Error al obtener el miembro");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 🔹 CREATE
  const addMember = async (memberData) => {
    try {
      setLoading(true);
      setError(null);
      const newMember = await createMember(memberData);
      setMembers((prev) => [...prev, newMember]);
      return newMember;
    } catch (err) {
      setError(err.message || "Error al crear miembro");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 🔹 UPDATE
  const edMember = async (id, memberData) => {
  try {
    setLoading(true);
    setError(null);
    const updated = await updateMember(id, memberData);
    setMembers((prev) =>
      prev.map((m) =>
        String(m._id) === String(id) ? updated : m
      )
    );
    return updated;
  } catch (err) {
    setError(err.response?.data?.error || "Error al actualizar miembro");
    throw err;
  } finally {
    setLoading(false);
  }
};



 // 🔹 PATH 
  const patchRolesMember = async (id, roles) => {
  try {
    setLoading(true);
    setError(null);

    const updated = await patchMemberRoles(id, roles);

    setMembers((prev) =>
      prev.map((m) =>
        m._id === id || m.id === id ? updated : m
      )
    );

    return updated;
  } catch (err) {
    setError(err.message || "Error al actualizar roles");
    throw err;
  } finally {
    setLoading(false);
  }
};
// 🔹 GET MEMBERS LEADERS (roles pastor/lider/diacono)
const fetchMembersLeaders = async () => {
  try {
    setLoading(true);
    setError(null);

    const data = await getMembersLeaders();

    setLeadersMembers(data); // 👈 estado nuevo
    return data;

  } catch (err) {
    setError(err.message || "Error al obtener líderes");
    throw err;

  } finally {
    setLoading(false);
  }
};

const fetchMembersChurchesPastors = async () => {
  try {
    setLoading(true);
    setError(null);

    const data = await getMembersChurchesPastors();

    setPastorsMembers(data); // 👈 estado nuevo
    return data;

  } catch (err) {
    setError(err.message || "Error al obtener líderes");
    throw err;

  } finally {
    setLoading(false);
  }
};
  // 🔹 DELETE
  const removeMember = async (id) => {
    try {
      setLoading(true);
      setError(null);
      await deleteMember(id);
      setMembers((prev) =>
        prev.filter((m) => m.id !== id && m._id !== id)
      );
    } catch (err) {
      setError(err.message || "Error al eliminar miembro");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const searchMemberByFilter = async (query) => {
  setLoading(true);
  setError(null);
  try {
    const data = await getMemberBySearch(query);
    return data; // ✅ DEVOLVER RESULTADO
  } catch (err) {
    setError(err.message || "Error al buscar miembros");
    throw err;
  } finally {
    setLoading(false);
  }
};


  return (
    <MembersContext.Provider
      value={{
        members,
        selectedMember,
        loading,
        error,
        fetchMembers,
        fetchMemberById,
        fetchMembersLeaders,
        fetchMembersChurchesPastors,
        pastorsMembers,
        addMember,
        edMember,
        patchRolesMember,
        removeMember,
        searchMemberByFilter,
      }}
    >
      {children}
    </MembersContext.Provider>
  );
};
