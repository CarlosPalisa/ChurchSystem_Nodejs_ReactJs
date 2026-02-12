export const validators = {
  required: (value) =>
    value ? null : "Este campo es obligatorio",

  minLength: (min) => (value) =>
    value && value.length >= min
      ? null
      : `Debe tener al menos ${min} caracteres`,

  maxLength: (max) => (value) =>
    value && value.length <= max
      ? null
      : `Debe tener como máximo ${max} caracteres`,

  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? null
      : "Email inválido",

  selectRequired: (value) =>
    value ? null : "Debe seleccionar una opción",
};
