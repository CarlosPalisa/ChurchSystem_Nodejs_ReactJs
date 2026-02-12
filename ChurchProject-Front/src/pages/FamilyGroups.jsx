

import { useEffect, useState } from "react";
import { getAllMembers } from "../services/membersService";
import axios from 'axios';
//import { createFamilyGroup } from "../services/familyGroupService";
import { useNameMember } from "../hooks/useNameMember";
import FgForm from "../components/familyGroup/FgForm";
import FgList from "../components/familyGroup/FgList";

export default function FamilyGroups() {

  const [members, setMembers] = useState([]);
  const [showUp18, setShowUp18] = useState(false);
  const [showUnder18, setShowUnder18] = useState(false); 


  const [formData, setFormData] = useState({
    father: "",
    mother: "",
    childrenUp18: [],
    childrenUnder18: []
  });

  useEffect(() => {
    getAllMembers().then(setMembers);
  }, []);

  /* =======================
     Helpers
  ======================= */

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isAdult = (member) => {
    const birth = new Date(member.birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age >= 18;
  };

  const toOption = (m) => ({
    value: m._id,
    label: `${m.lastName} ${m.name}`
  });

  /* =======================
     HIJOS -18
  ======================= */

  const addChildUnder18 = () => {    
    setFormData(prev => ({
      ...prev,
      childrenUnder18: [...prev.childrenUnder18, { name: "", age: "" }]
    }));
  };

  const removeChildUnder18 = (index) => {
    setFormData(prev => ({
      ...prev,
      childrenUnder18: prev.childrenUnder18.filter((_, i) => i !== index)
    }));
  };
    const updateChildUnder18 = (index, field, value) => {
  setFormData(prev => {
    const updated = [...prev.childrenUnder18];

    updated[index] = {
      ...updated[index],
      [field]: field === "age" ? Number(value) : value
    };

    return {
      ...prev,
      childrenUnder18: updated
    };
  });
};


  /* =======================
     OPCIONES FILTRADAS
  ======================= */

  const adultMembers = members.filter(isAdult).map(toOption);

  const fatherOptions = adultMembers.filter(
    m =>
      m.value !== formData.mother &&
      !formData.childrenUp18.includes(m.value)
  );

  const motherOptions = adultMembers.filter(
    m =>
      m.value !== formData.father &&
      !formData.childrenUp18.includes(m.value)
  );

  const childrenUp18Options = adultMembers.filter(
    m =>
      m.value !== formData.father &&
      m.value !== formData.mother
  );

  /* =======================
     VALIDACIÓN
  ======================= */

  const validateForm = () => {
    if (!formData.father) {
      alert("Debe seleccionar un padre o jefe de familia");
      return false;
    }

    if (formData.father === formData.mother) {
      alert("Padre y madre no pueden ser la misma persona");
      return false;
    }

    for (const child of formData.childrenUnder18) {
      if (!child.name.trim()) {
        alert("Todos los hijos menores deben tener nombre");
        return false;
      }

      const age = Number(child.age);
      if (isNaN(age) || age < 0 || age >= 18) {
        alert("La edad de los hijos menores debe ser entre 0 y 17");
        return false;
      }
    }

    return true;
  };

  /* =======================
     SUBMIT
  ======================= */

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(
      formData.childrenUnder18.map((c) => ({
        age: c.age,
        type: typeof c.age,
      })),
    );

    try {
      // Llamamos a la API
      const savedFamily = await createFamilyGroup(formData);
      console.log("Grupo familiar guardado en backend:", savedFamily);

      alert("Grupo familiar se cargo correctamente!");
      setFormData({
        father: "",
        mother: "",
        childrenUp18: [],
        childrenUnder18: [],
      });
    } catch (error) {
      console.error("Error al guardar Grupo familiar:", error);
      alert("Hubo un error al guardar el Grupo familiar. Revisa la consola.");
    }
  };

  const [familyGroup, setFamilyGroup] = useState([]);
  const [father, setFather]=useState([])
  const [mother, setmother]=useState([])


  useEffect(() => {
    axios.get('http://localhost:4000/api/family')
      .then(res => setFamilyGroup(res.data))
      .catch(err => console.error(err));
  }, []);

  const [memberNames, setMemberNames] = useState({});


  useEffect(() => {
  if (!familyGroup?.length) return;

  const memberIds = [
    ...new Set(
      familyGroup
        .flatMap(fg => [fg.father, fg.mother])
        .filter(Boolean)
    )
  ];

  const fetchMembers = async () => {
    try {
      const requests = memberIds.map(id =>
        axios.get(`http://localhost:4000/api/members/${id}`)
      );

      const responses = await Promise.all(requests);

      const namesMap = {};
      responses.forEach(res => {
        namesMap[res.data._id] = `${res.data.name} ${res.data.lastName}`;
      });

      setMemberNames(namesMap);
    } catch (err) {
      console.error(err);
    }
  };

  fetchMembers();
}, [familyGroup]);

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 h-[calc(85vh-6.5rem)]">
        <div className="flex justify-center items-start h-full p-5 mt-16">
          <div className="flex gap-6 h-full w-full">
            {/* FORMULARIO */}
              <FgForm />
            {/* LISTADO */}
            <div className="w-2/3 bg-white rounded-xl shadow-md p-4 flex flex-col h-full overflow-hidden p-s">                            
              <h2 className="text-2xl font-bold mb-4 bg-blue-700 text-white p-3  text-center rounded-xl">Grupos Familiares</h2>
              <FgList />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
