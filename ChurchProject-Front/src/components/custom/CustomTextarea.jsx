// export default function CustomTextarea({
//   label,
//   name,
//   value,
//   onChange,
//   placeholder,
//   rows = 4,
//   error,
// }) {
//   return (
//     <div className="w-full mb-4">
//       {label && (
//         <label
//           htmlFor={name}
//           className="block text-sm font-medium text-gray-700 mb-1"
//         >
//           {label}
//         </label>
//       )}

//       <textarea
//         id={name}
//         name={name}
//         rows={rows}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         className={`w-full border rounded-lg px-3 py-2 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
//           ${error ? "border-red-500" : "border-gray-300"}
//         `}
//       />

//       {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//     </div>
//   );
// }
import { forwardRef } from "react";

const CustomTextarea = forwardRef(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && <label className="text-sm font-medium">{label}</label>}

        <textarea
          ref={ref}
          {...props}
          className="border rounded px-3 py-2 resize-none"
        />

        {error && (
          <p className="text-red-500 text-sm">{error.message}</p>
        )}
      </div>
    );
  }
);

export default CustomTextarea;
