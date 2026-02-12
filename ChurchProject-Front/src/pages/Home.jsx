import { Link } from "react-router-dom";
import { InfoIcon,LogIn } from "lucide-react";
// import Navbar from "../components/layaut/Navbar";

function Home() {
  return (
   <div className="min-h-screen bg-[url('/home.png')] bg-no-repeat bg-center bg-cover relative">

  {/* overlay oscuro */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />

  {/* layout principal */}
  <div className="relative z-10 flex items-center justify-center min-h-screen px-6">

    <div className="grid md:grid-cols-2 items-center gap-12 max-w-6xl w-full">

      {/* TEXTO IZQUIERDA */}
      <div className="text-center md:text-left">

        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-xl">
          Management Member System Church
        </h1>

        <p className="text-white/80 mb-10 text-lg max-w-lg">
          Administra miembros, grupos, eventos y actividades desde un solo sistema centralizado.
        </p>

        <Link
          to="/members"
          className="group inline-flex items-center gap-3 px-10 py-4 
                     bg-transparent text-white font-semibold rounded-xl 
                     shadow-2xl hover:bg-gray-700 transition-all duration-300"
        >
          <LogIn className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          Ingresar al sistema
        </Link>
      </div>

      {/* LOGO DERECHA */}
      <div className="relative flex justify-center">

        {/* glow detrás del logo */}
        <div className="absolute w-72 h-72 bg-blue-500/30 blur-3xl rounded-full" />

        <img
          src="/iglesia.png"
          alt="Salvación Soluciones Informáticas"
          className="relative w-56 md:w-80 drop-shadow-2xl animate-[float_6s_ease-in-out_infinite]"
        />

      </div>

    </div>
  </div>
</div>


  );
  {
    /* <div className="h-screen bg-[url('/home.png')] bg-no-repeat bg-cover"> */
  }
  {
    /* <img src="./public/home.png" alt=""  className="w-full h-full"/> */
  }

  // );
}

export default Home;
