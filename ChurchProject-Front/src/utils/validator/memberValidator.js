// src/utils/validators/memberValidator.js

export const memberValidator = {
  name: [
    (val) => (!val?.trim() ? "El nombre es obligatorio" : ""),
  ],

  lastName: [
    (val) => (!val?.trim() ? "El apellido es obligatorio" : ""),
  ],

  dni: [
    (val) => (!val?.trim() ? "El DNI es obligatorio" : ""),
  ],

  phone: [
    (val) => (!val?.trim() ? "El teléfono es obligatorio" : ""),
  ],

  birthPlace: [
    (val) =>
      !val?.trim() ? "El lugar de nacimiento es obligatorio" : "",
  ],

  birthDate: [
    (val) => (!val ? "La fecha de nacimiento es obligatoria" : ""),
  ],

  memberCivilState: [
    (val) => (!val ? "El estado civil es obligatorio" : ""),
  ],

  job: [
    (val) => (!val?.trim() ? "La ocupación es obligatoria" : ""),
  ],

  email: [
    (val) => {
      if (!val) return "El email es obligatorio";
      if (!/\S+@\S+\.\S+/.test(val)) return "El email no es válido";
      return "";
    },
  ],

  membership: [
    (val) =>
      !val ? "El estado de membresía es obligatorio" : "",
  ],

  adressStreet: [
    (val) => (!val?.trim() ? "La calle es obligatoria" : ""),
  ],

  adressNumber: [
    (val) => (!val ? "El número es obligatorio" : ""),
  ],

  // Opcionales
  adressNeverhood: [],
  adressFlat: [],
  adressNumDpto: [],

  isBaptized: [
    (val) =>
      val === null || val === undefined
        ? "Debe indicar si está bautizado"
        : "",
  ],

  // Condicionales (por ahora opcionales)
  otherChurchName: [],
  otherChurchAddress: [],
  otherChurchCity: [],
  otherChurchProvince: [],
  otherChurchPastor: [],

  notes: [],
};
