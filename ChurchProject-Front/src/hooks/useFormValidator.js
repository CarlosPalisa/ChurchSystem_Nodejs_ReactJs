import { useState } from "react";

const validateField = (value, rules = [], data) => {
  for (const rule of rules) {
    const error = rule(value, data);
    if (error) return error;
  }
  return "";
};

export const useFormValidator = (initialValues, validators) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));

    if (validators[name]) {
      const error = validateField(value, validators[name], {
        ...values,
        [name]: value,
      });
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    Object.keys(validators).forEach((field) => {
      const error = validateField(values[field], validators[field], values);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    values,
    errors,
    handleChange,
    validateForm,
    setValues, // útil para edición
    setErrors,
  };
};
