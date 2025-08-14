import React, { useState } from "react";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [cargando, setCargando] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setCargando(true);
    setErrorMsg("");

    const payload = { Correo: correo, Contraseña: contraseña };


    try {
      const response = await fetch("https://localhost:44364/api/User/Login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        // Guardamos el correo para usar en la verificación
        sessionStorage.setItem("tempCorreo", correo);
        // Navegar a la pantalla de verificación sin reenviar código
        navigate("/verificar-codigo");
      } else {
        const error = await response.text();
        setErrorMsg("Error al iniciar sesión: " + error);
        setContraseña("");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Error de conexión con el servidor.");
      setContraseña("");
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo">
            <a href="/login">
              <img src="/assets/logo.png" className="logo-img" alt="logo" />
            </a>
          </div>
        </nav>
      </header>

      <div className="breadcrumb">
        <p>
          <a href="/login">Inicio</a> &gt; Acceder a mi cuenta
        </p>
      </div>

      <main>
        <section className="login-panel">
          <h2>Acceder a mi cuenta</h2>

          <form className="login-form" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Correo Electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              disabled={cargando}
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              required
              disabled={cargando}
            />
            <a href="/recuperar">Olvidé mi contraseña</a>
            <button type="submit" disabled={cargando}>
              {cargando ? "Cargando..." : "Iniciar Sesión"}
            </button>
            {errorMsg && <p className="error-message">{errorMsg}</p>}
            <p>
              ¿Aún no tienes cuenta? <a href="/crear-usuario">Registrarme</a>
            </p>
          </form>
        </section>
      </main>
    </>
  );
}
