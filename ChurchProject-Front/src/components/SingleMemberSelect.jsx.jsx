import CustomSelect from "./CustomSelect";

export default function SingleMemberSelect({
  label,
  value,
  options,
  onChange
}) {
  return (
    <div className="border rounded-lg p-3 space-y-2">
      <CustomSelect
        label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        options={[
          { value: "", label: "Seleccionar..." },
          ...options
        ]}
      />
    </div>
  );
}
