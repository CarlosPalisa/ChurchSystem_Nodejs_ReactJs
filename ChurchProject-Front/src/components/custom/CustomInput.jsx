// import { ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/outline';
// import autoprefixer from 'autoprefixer';

// export default function CustomInput({
//   label,
//   type = "text",
//   name,
//   autoComplete,
//   placeholder,
//   value,
//   onChange,
//   disabled = false,
//   hidden = false,
//   className,
//   children,
//   icon: Icon, 
  
// }) {
//   return (
//     <div className="w-full mb-4">
//       {label && (
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           {label}
//         </label>
//       )}

//       <div className="relative">
//         {/* Ícono opcional a la izquierda */}
//         {Icon && (
//           <Icon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
//         )}

//         <input
//           type={type}
//           name={name}
//           autoComplete={autoComplete}
//           placeholder={placeholder}
//           value={value}
//           onChange={onChange}
//           //  onChange={(e) => onChange(name, e.target.value)}
//           disabled={disabled}
//           hidden={hidden}
//           // className={`w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
//           //   ${Icon ? "pl-10" : ""}
//           // `}
//           className={`
//             w-full border rounded-lg px-3 py-2
//             focus:outline-none focus:ring-2 transition
//             ${className ?? "border-gray-300 focus:ring-blue-500 focus:border-blue-500"}
//             ${Icon ? "pl-10" : ""}
//           `}
//         />
//         {children}
//       </div>
//     </div>
//   );
// }

import { forwardRef } from "react";

// const CustomInput = forwardRef(({ label, ...props }, ref) => {
//   return (
//     <div className="flex flex-col gap-1">
//       {label && <label className="text-sm font-medium">{label}</label>}
//       <input
//         ref={ref}
//         {...props}
//         className="border rounded px-3 py-2"
//       />
//     </div>
//   );
// });
// export default function CustomInput({ type, label, children, ...props }) {
//   return (
//     <div className="relative">
//       {label && <label className="block mb-1">{label}</label>}

//       <input
//         {...props}
//         className="w-full pr-10 border rounded px-3 py-2"
//       />

//       {children && (
//         <div className="absolute inset-y-0 right-0 flex items-center pr-3">
//           {children}
//         </div>
//       )}
//     </div>
//   );
// }
export default function CustomInput({
  label,
  error,
  children,
  className = "",
  ...props
}) {
  return (
    <div className="w-full space-y-1">
      {/* LABEL */}
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* INPUT WRAPPER */}
      <div className="relative w-full">
        <input
          {...props}
          className={`
            w-full border rounded-lg px-3 py-2 pr-10
            focus:outline-none focus:ring-2
            ${className}
          `}
        />

        {/* ICONO (OJITO) */}
        {children}
      </div>

      {/* ERROR */}
      {error && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
}



//export default CustomInput;
