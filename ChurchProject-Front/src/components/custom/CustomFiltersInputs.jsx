import { useState, useEffect, useContext } from "react";
import CustomInput from "./CustomInput";
import { useMembers } from "../../context/MemberContext";

export default function FiltersInputs({ 
  onSubmit,
  label,
 }) {
  const [formData, setFormData] = useState({
    filter: "",
  });

  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const { searchMemberByFilter } = useMembers();

  const handleChange = (valueOrEvent) => {
    const value = valueOrEvent?.target
      ? valueOrEvent.target.value
      : valueOrEvent;

    setFormData({ filter: value });
  };

useEffect(() => {
  if (formData.filter.length < 2) {
    setSuggestions([]);
    onSubmit?.(null);
    return;
  }

  const fetchSuggestions = async () => {
    try {
      const data = await searchMemberByFilter(formData.filter);
      setSuggestions(data);
    } catch (e) {
      console.error(e);
    }
  };

  fetchSuggestions();
}, [formData.filter]);


  const handleSelect = (item) => {
   // const fullName = `${item.name} ${item.lastName}`;
  setFormData({ filter: item.label });
  setSuggestions([]);
  //onSubmit?.(item.label); 
  onSubmit?.({
    id: item.id,
    name: item.label
  });

};


  return (
    <div className="relative w-full">
      <CustomInput
        label={label}
        value={formData.filter}
        onChange={handleChange}
        placeholder="Ej: Miembro, Apellido, Nombre..."
      />

      {loading && (
        <div className="absolute bg-white border w-full p-2 text-sm">
          Buscando...
        </div>
      )}

      {suggestions.length > 0 && (
        <ul className="absolute z-10 w-full bg-white border rounded shadow">
          {suggestions.map((item) => (
            <li
              key={item.id}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleSelect(item)}
            >
              {item.label} 
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
