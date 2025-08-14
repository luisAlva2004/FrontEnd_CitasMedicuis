import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/RecuperarUsuario.css";

export default function VerificarCodigoLogin() {
  const navigate = useNavigate();
  const [codigo, setCodigo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const [reenviando, setReenviando] = useState(false);

  const correo = sessionStorage.getItem("tempCorreo");

  const verificarCodigo = async () => {
  if (!codigo || codigo.length !== 6) {
    setMensaje("El código debe tener 6 dígitos.");
    return;
  }

  setCargando(true);
  setMensaje("");

  try {
    const response = await fetch("https://localhost:44364/api/User/VerificarCodigoLogin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, codigo }),
    });

    if (response.ok) {
      const data = await response.json();

      // Guardar datos del usuario en localStorage
      localStorage.setItem(
        "usuarioLogueado",
        JSON.stringify({ idUsuario: data.idUsuario, idRol: data.idRol })
      );

      setMensaje("Código verificado. Redirigiendo...");

      setTimeout(() => {
        switch (data.idRol) {
          case 1:
            navigate("/dashboard-admin");
            break;
          case 2:
            navigate("/dashboard-doctor");
            break;
          case 3:
            navigate("/dashboard-paciente");
            break;
          default:
            alert("Rol desconocido.");
        }
      }, 1000);
    } else {
      const error = await response.text();
      setMensaje("Código incorrecto o expirado: " + error);
    }
  } catch (error) {
    console.error(error);
    setMensaje("Error de conexión.");
  } finally {
    setCargando(false);
  }
};


  // Reenviar código de login
  const reenviarCodigo = async () => {
    setMensaje("");
    setReenviando(true);

    try {
      const response = await fetch("https://localhost:44364/api/User/ReenviarCodigoLogin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo }),
      });

      if (response.ok) {
        setMensaje("Código reenviado correctamente a tu correo.");
      } else {
        const text = await response.text();
        setMensaje("Error al reenviar el código: " + text);
      }
    } catch (error) {
      console.error(error);
      setMensaje("Error al reenviar el código.");
    } finally {
      setReenviando(false);
    }
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="spacer"></div>
          <div className="logo">
            <a href="/login">
              <img src="/assets/logo.png" className="logo-img" alt="logo" />
            </a>
          </div>
          <div className="spacer"></div>
        </nav>
      </header>

      <div className="breadcrumb">
        <p>
          <a href="/login">Inicio</a> &gt; Verificación de Código
        </p>
      </div>

      <section className="recuperar-container">
        <h2>Verificación en Dos Pasos</h2>
        <p className="subtitulo">
          Ingresa el código que hemos enviado a tu correo
        </p>

        <div className="form-box">
          <input
            type="text"
            placeholder="Código de 6 dígitos"
            className="input-campo"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            maxLength={6}
            required
          />

          <button className="boton-principal" onClick={verificarCodigo} disabled={cargando}>
            {cargando ? "Verificando..." : "Verificar Código"}
          </button>

          <button
            className="boton-secundario"
            onClick={reenviarCodigo}
            style={{ marginTop: "1rem" }}
            disabled={reenviando}
          >
            {reenviando ? "Reenviando..." : "¿No recibiste el código? Reenviar"}
          </button>

          {mensaje && <p style={{ marginTop: "1rem", color: "#2e7d6f", textAlign: "center" }}>{mensaje}</p>}
        </div>
      </section>
    </>
  );
}
