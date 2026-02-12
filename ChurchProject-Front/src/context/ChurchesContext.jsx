import { createContext, useContext, useState } from "react";
import {
  getAllChurch,
   createChurch,
   updateChurch,
   deleteChurch,
} from "../services/churchService";

const ChurchesContext = createContext(null);

export const useChurches = () => {
  const context = useContext(ChurchesContext);
  if (!context) {
    throw new Error("useChurchs debe usarse dentro de ChurchsProvider");
  }
  return context;
};

export const ChurchesProvider = ({ children }) => {

  const [churches, setChurches] = useState([]);
  const [selectedChurch, setSelectedChurch] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

//  CREATE
  const addChurch = async (churchData) => {
    try {
      setLoading(true);
      setError(null);
      const newChurch = await createChurch(churchData);
      setChurches((prev) => [...prev, newChurch]);
      return newChurch;
    } catch (err) {
      setError(err.message || "Error al crear iglesia");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  //  GET ALL
  const fetchChurches = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllChurch();
        setChurches(data);
        return data;
      } catch (err) {
        setError(err.message || "Error al obtener iglesias ");
        throw err;
      } finally {
        setLoading(false);
      }
    };

    const editChurch = async (id, churchData) => {
      try {
        setLoading(true);
        setError(null);
        const updated = await updateChurch(id, churchData);
        setChurches((prev) =>
          prev.map((c) => (String(c._id) === String(id) ? updated : c)),
        );

        return updated;
      } catch (err) {
        setError(err.response?.data?.message || "Error al actualizar iglesia");
        throw err;
      } finally {
        setLoading(false);
      }
    };

    const removeChurch = async (id) => {
      try {
        setLoading(true);
        setError(null);

        await deleteChurch(id);
        setChurches((prev) => prev.filter((c) => c._id !== id));
        setLocalError("Error al eliminar iglesia ");
        return true;
      } catch (err) {
        throw err;
      } finally {
        setLoading(false);
      }
    };


    return (
    <ChurchesContext.Provider
      value={{
        churches,
        selectedChurch,
        loading,
        error,
        fetchChurches,
        addChurch,
        editChurch,
        removeChurch,
      }}
    >
      {children}
    </ChurchesContext.Provider>
  );

}