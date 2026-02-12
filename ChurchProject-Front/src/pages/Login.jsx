// import { useState } from 'react';
// import { login } from "../services/authService";
// import { useNavigate } from 'react-router-dom';

// export default function LoginForm() {
//   const [credentials, setCredentials] = useState({
//     userName: '',
//     password: '',
//   });

//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setCredentials({ ...credentials, [e.target.name]: e.target.value });
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!credentials.userName) newErrors.userName = 'El correo es obligatorio';
//     //else if (!/\S+@\S+\.\S+/.test(credentials.email)) newErrors.email = 'Correo inválido';
//     if (!credentials.password) newErrors.password = 'La contraseña es obligatoria';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     // e.preventDefault();
//     // if (!validate()) return;
//     // console.log('Login con:', credentials);
//     // alert('Inicio de sesión exitoso!');
//     // window.location.href = '/home';
//     // setCredentials({ email: '', password: '' });
//       e.preventDefault();

//   if (!validate()) return;

//   try {
//     const result = await login(credentials);

//     console.log("Login exitoso:", result);

//     // redirección
//     navigate("/home");

//     // limpiar formulario
//     setCredentials({ userName: "", password: "" });
//   } catch (error) {
//     console.error("Error de login:", error);
//     alert(error.message || "Credenciales inválidas");
//   }
//   };

//   return (
//         <div className="flex flex-col items-center justify-center h-screen text-center bg-blue-900 ">
//           <h1 className="text-2xl font-bold mb-6 text-center text-white">AppChurch: Bienvenido al sistema</h1>
//           <div className="w-full max-w-sm mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
//               <h2 className="text-2xl font-bold mb-6 text-center">Iniciar Sesión</h2>
//               <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                       <label className="block mb-1 font-semibold">Correo Electrónico</label>
//                       <input
//                           type="text"
//                           name="userName"
//                           value={credentials.userName}
//                           onChange={handleChange}
//                           className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       />
//                       {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
//                   </div>

//                   <div>
//                       <label className="block mb-1 font-semibold">Contraseña</label>
//                       <input
//                           type="password"
//                           name="password"
//                           value={credentials.password}
//                           onChange={handleChange}
//                           className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       />
//                       {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
//                   </div>

//                   <button
//                       type="submit"
//                       className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
//                   >
//                       Iniciar Sesión
//                   </button>
//               </form>
//           </div>
//       </div>

//   );
// }
import LoginForm from "../components/auth/loginForm";

export default function LoginPage() {
  return (
     <div className="min-h-screen bg-[url('/home.png')] bg-no-repeat bg-center bg-cover relative">
    <div className="flex items-center justify-center h-screen">
      <div className="w-full max-w-sm p-6 bg-white rounded-xl shadow-lg backdrop-blur-md bg-white/10">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-900 underline">
          Magnamet Member System 
        </h1>
        <LoginForm />
      </div>
    </div>
    </div>
  );
}

