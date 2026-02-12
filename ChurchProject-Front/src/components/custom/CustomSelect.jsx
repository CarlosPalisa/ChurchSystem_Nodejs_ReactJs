import { forwardRef } from "react";

const CustomSelect = forwardRef(
  ({ label, options, error, ...props }, ref) => (
    <div className="flex flex-col gap-1">
      {label && <label className="font-medium">{label}</label>}

      <select
        ref={ref}
        {...props}
        className={`w-full border rounded-lg px-3 py-2 bg-white 
          focus:outline-none focus:ring-2 focus:ring-blue-500
          ${error ? "border-red-500" : "border-gray-300"}
        `}
      >
        <option value="">Seleccionar</option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-red-500 text-sm mt-1">{error.message}</p>
      )}
    </div>
  )
);

export default CustomSelect;

