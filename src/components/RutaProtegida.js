import React from "react";
import { Navigate } from "react-router-dom";

export default function RutaProtegida({ children }) {
const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));

// Si no hay usuario logueado, redirige al login
if (!usuario) {
    return <Navigate to="/inicio" replace />;
}

return children;
}
