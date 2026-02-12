// File: src/App.jsx
// import { Routes, Route } from "react-router-dom";
// import Layout from "./components/Layaut/Layaut";

// import Login from "./pages/Login";
// import Home from "./pages/Home";
// import MembersPage from "./pages/Member";
// import ChurchesPage from "./pages/Churches"
// import ActivityPage from "./pages/Activities";
// import Departments from "./pages/Departments";
// import EventsPage from "./pages/Events";
// import FamilyGroups from "./pages/FamilyGroups";
// import RolePage from "./pages/Roles";
// import ServiceChurches from "./pages/ServicesChurches";
// import UsersPage from "./pages/Users";

// function App() {
//   return (
//     <Routes>

//       {/* Ruta pública */}
//       <Route path="/" element={<Login />} />

//       {/* Rutas con layout */}
//       <Route element={<Layout />}>
//         <Route path="/home" element={<Home />} />
//         <Route path="/churches" element={<ChurchesPage />} />
//         <Route path="/members" element={<MembersPage />} />
//         <Route path="/activity" element={<ActivityPage />} />
//         <Route path="/department" element={<Departments />} />
//         <Route path="/event" element={<EventsPage />} />
//         <Route path="/familyGroup" element={<FamilyGroups />} />
//         <Route path="/roles" element={<RolePage />} />
//         <Route path="/service" element={<ServiceChurches />} />

//         <Route path="/user" element={<UsersPage />} />
//       </Route>

//     </Routes>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/Login";
import Layout from "./components/layaut/Layaut";
import Home from "./pages/Home";
import ChurchesPage from "./pages/Churches";
import MembersPage from "./pages/Member";
import ActivityPage from "./pages/Activities";
import Departments from "./pages/Departments";
import EventsPage from "./pages/Events";
import FamilyGroups from "./pages/FamilyGroups";
import RolePage from "./pages/Roles";
import ServiceChurches from "./pages/ServicesChurches";
import UsersPage from "./pages/Users";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

function App() {
  return (
    <Routes>
      {/* LOGIN */}
      <Route
        path="/"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      {/* APP PRIVADA */}
      <Route
        element={
          <ProtectedRoute>
            {<Layout />}
          </ProtectedRoute>
        }
      >
        <Route path="/home" element={<Home />} />
        <Route path="/churches" element={<ChurchesPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/activity" element={<ActivityPage />} />
        <Route path="/department" element={<Departments />} />
        <Route path="/event" element={<EventsPage />} />
        <Route path="/familyGroup" element={<FamilyGroups />} />
        <Route path="/roles" element={<RolePage />} />
        <Route path="/service" element={<ServiceChurches />} />
        <Route path="/user" element={<UsersPage />} />
      </Route>
    </Routes>
  );
}

export default App;
