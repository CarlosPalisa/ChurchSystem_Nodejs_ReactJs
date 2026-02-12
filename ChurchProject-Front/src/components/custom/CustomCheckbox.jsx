// export default function CustomCheckbox({
//   label,
//   name,
//   checked,
//   onChange,
//   error,
// }) {
//   return (
//     <div className="flex items-center mb-4">
//       <input
//         id={name}
//         name={name}
//         type="checkbox"
//         checked={checked}
//         // onChange={onChange}
//         onChange={(e) => onChange(e.target.checked)}
//         className={`h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500 
//           ${error ? "border-red-500 focus:ring-red-500" : ""}
//         `}
//       />

//       {label && (
//         <label
//           htmlFor={name}
//           className="ml-2 block text-sm text-gray-700 select-none cursor-pointer"
//         >
//           {label}
//         </label>
//       )}

//       {error && <p className="text-red-500 text-sm ml-2">{error}</p>}
//     </div>
//   );
// }
import React from "react";

const CustomCheckbox = React.forwardRef(
  ({ label, checked, onChange }, ref) => (
    <label className="flex gap-2 items-center cursor-pointer">
      <input
        type="checkbox"
        ref={ref}
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  )
);

export default CustomCheckbox;




