// components/CustomCheckSelect.jsx

export default function CustomCheckSelect({
  label,
  name,
  options,
  value = [],
  onChange,
}) {
  const handleCheckboxChange = (e) => {
    const { value: val, checked } = e.target;
    let newValues;

    if (checked) {
      newValues = [...value, val];
    } else {
      newValues = value.filter((item) => item !== val);
    }

    onChange({ target: { name, value: newValues } });
  };

  return (
    <div className="mb-4">
      <label className="font-semibold">{label}</label>
      <div className="space-y-2 mt-2">
        {options.map((opt) => (
          <label key={opt.value} className="block">
            <input
              type="checkbox"
              name={name}
              value={opt.value}
              checked={value.includes(opt.value)}
              onChange={handleCheckboxChange}
              className="mr-2"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}
