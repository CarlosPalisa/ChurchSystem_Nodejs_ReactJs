export const getLabelFromOptions = (value, options) => {
  const found = options.find((opt) => opt.value === value);
  return found ? found.label : value;
};
