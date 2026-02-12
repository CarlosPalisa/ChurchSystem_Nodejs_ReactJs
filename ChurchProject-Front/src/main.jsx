// File: src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./tailwind.css";
import "./index.css";

import { MembersProvider } from "./context/MemberContext.jsx";
import { ModulesProvider } from "./context/ModulesContext.jsx";
import { ChurchesProvider } from "./context/ChurchesContext.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import { AuthProvider } from "./context/AuthContext";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <UserProvider>
          <MembersProvider>
            <ModulesProvider>
              <ChurchesProvider>
                <App />
              </ChurchesProvider>
            </ModulesProvider>
          </MembersProvider>
        </UserProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);




