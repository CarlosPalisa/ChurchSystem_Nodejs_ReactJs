import { createContext, useContext, useState } from "react";
import { createUser } from "../services/userService.js";

const UserContext = createContext();

/* ============================
    PROVIDER
============================ */
export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ============================
      ADD USER
  ============================ */
  const addUser = async (userData) => {
    try {
      setLoading(true);

      const savedUser = await createUser(userData);

      setUsers((prev) => [...prev, savedUser]);

      return savedUser;
    } catch (error) {
      console.error("Error creando usuario:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserContext.Provider
      value={{
        users,
        addUser,
        loading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

/* ============================
    CUSTOM HOOK
============================ */
export function useUsers() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUsers debe usarse dentro de <UserProvider>");
  }

  return context;
}
