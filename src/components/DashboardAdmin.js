import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/DashboardAdmin.css";

export default function DashboardAdmin() {
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));

    if (!usuario || usuario.idRol !== 1) {
      alert("No tienes acceso a esta página.");
      navigate("/");
    } else {
      setCargando(false);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("usuarioLogueado");
    // Aquí si quieres, también puedes llamar a tu API para cerrar sesión en backend
    navigate("/login");
  };

  if (cargando) return <div className="cargando">Cargando...</div>;

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="spacer"></div>
          <div className="logo">
            <a href="/">
              <img src="/assets/logo.png" alt="logo" className="logo-img" />
            </a>
          </div>
          <div className="spacer"></div>

          <button className="btn-logout" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        </nav>
      </header>

      <nav className="breadcrumb">
        <a href="/">Inicio</a> &gt; <span>Panel de Administrador</span>
      </nav>

      <section className="panel-admin">
        <h2>Bienvenido, Administrador</h2>
        <p>Desde aquí puedes gestionar doctores, pacientes y usuarios.</p>

        <div className="acciones">
          <button onClick={() => navigate("/registro-doctor")}>
            Registrar Doctor
          </button>
          <button onClick={() => navigate("/registro-admin")}>
            Registrar Administrador
          </button>
        </div>
      </section>
    </>
  );
}
