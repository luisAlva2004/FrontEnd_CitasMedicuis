// src/components/RecuperarUsuario.js
import React, { useState } from "react";
import "../styles/RecuperarUsuario.css";
import { Link } from "react-router-dom";

export default function RecuperarUsuario() {
  const [email, setEmail] = useState("");
  const [paso, setPaso] = useState(1);
  const [codigo, setCodigo] = useState("");
  const [nuevaContrasena, setNuevaContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [reenviando, setReenviando] = useState(false); // nuevo estado

  // Enviar código al correo
  const enviarCodigo = async () => {
    setMensaje("");
    setError("");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setError("Por favor, ingresa tu correo electrónico.");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Por favor, ingresa un correo electrónico válido.");
      return;
    }

    try {
      const response = await fetch("https://localhost:44364/api/User/RecuperarContrasena", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo: email }),
      });

      if (response.ok) {
        setPaso(2);
        setMensaje("Código enviado al correo.");
      } else {
        const text = await response.text();
        setMensaje(text || "Error enviando código.");
      }
    } catch {
      setMensaje("Error en la conexión con el servidor.");
    }
  };

  // Reenviar código en paso 2
  const reenviarCodigo = async () => {
    setMensaje("");
    setError("");
    setReenviando(true);

    try {
      const response = await fetch("https://localhost:44364/api/User/ReenviarCodigoRecuperacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo: email }),
      });

      if (response.ok) {
        setMensaje("Código reenviado al correo.");
      } else {
        const text = await response.text();
        setMensaje(text || "Error al reenviar el código.");
      }
    } catch {
      setMensaje("Error en la conexión con el servidor.");
    } finally {
      setReenviando(false);
    }
  };

  // Verificar código con validación de 6 dígitos numéricos
  const verificarCodigo = async () => {
    setMensaje("");
    setError("");
    if (!codigo) {
      setError("Por favor, ingresa el código recibido.");
      return;
    }

    if (!/^\d{6}$/.test(codigo)) {
      setError("El código debe tener exactamente 6 dígitos numéricos.");
      return;
    }

    try {
      const response = await fetch("https://localhost:44364/api/User/VerificarCodigo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo: email, codigo }),
      });

      if (response.ok) {
        setPaso(3);
        setMensaje("Código verificado. Ahora ingresa tu nueva contraseña.");
      } else {
        const text = await response.text();
        setMensaje(text || "Código incorrecto o expirado.");
      }
    } catch {
      setMensaje("Error en la conexión con el servidor.");
    }
  };

  //Funcion para verificar que la contraseña no contenga contraseñas comunes o patrones
    const [errorPassword, setErrorPassword] = useState("");
  
    function esContrasenaCoherente(password) {
      const comunes = ["password", "123456", "qwerty", "admin", "letmein"];
      const contienePatronRepetido = /(.)\1{2,}/; // + de tres letras iguales seguidas
      const soloUnaLetraRepetida = /^([a-zA-Z])\1{4,}/; // ej: Aaaaa
  
      const esComun = comunes.some((word) =>
        password.toLowerCase().includes(word)
      );
  
      return !esComun && !contienePatronRepetido.test(password) && !soloUnaLetraRepetida.test(password);
    }

  // Cambiar contraseña
  const cambiarContrasena = async () => {
    setMensaje("");
    setError("");

    if (!nuevaContrasena || !confirmarContrasena) {
      setError("Por favor, completa ambos campos de contraseña.");
      return;
    }
    if (nuevaContrasena !== confirmarContrasena) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (!esContrasenaCoherente(nuevaContrasena)) {
    setError(
      "La contraseña no debe tener patrones repetidos ni palabras comunes como '123456', 'password', etc."
    );
    return;
  }

  const requisitos = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!requisitos.test(nuevaContrasena)) {
    setError(
      "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial."
    );
    return;
  }

    try {
      const response = await fetch("https://localhost:44364/api/User/CambiarContrasena", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo: email,
          codigo,
          nuevaContrasena,
        }),
      });

      if (response.ok) {
        setPaso(4);
        setMensaje("Contraseña cambiada exitosamente. Puedes iniciar sesión.");
      } else {
        const text = await response.text();
        setMensaje(text || "Error cambiando la contraseña.");
      }
    } catch {
      setMensaje("Error en la conexión con el servidor.");
    }
  };

  return (
    <>
      {/* Encabezado */}
      <header>
        <nav className="navbar">
          <div className="spacer"></div>
          <div className="logo">
            <Link to="/login">
              <img src="/assets/logo.png" className="logo-img" alt="logo" />
            </Link>
          </div>
          <div className="spacer"></div>
        </nav>
      </header>

      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/login">Inicio</Link> &gt;
        <Link to="/inicio">Acceder a mi cuenta</Link> &gt;
        <span> Recuperar cuenta de Paciente</span>
      </nav>

      {/* Formulario recuperación */}
      <section className="recuperar-container">
        <h2>Recuperar Contraseña</h2>
        <p className="subtitulo">
          Introduzca el correo electrónico con el que te has registrado
        </p>

        {mensaje && (
          <div style={{ marginBottom: "1rem", color: "green" }}>{mensaje}</div>
        )}

        {error && (
          <div style={{ marginBottom: "1rem", color: "red" }}>{error}</div>
        )}

        {paso === 1 && (
          <div className="form-box">
            <input
              type="email"
              placeholder="Correo Electrónico"
              className="input-campo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="boton-principal" onClick={enviarCodigo}>
              Enviar Código al Correo
            </button>
          </div>
        )}

        {paso === 2 && (
          <div className="form-box">
            <input
              type="text"
              placeholder="Introduce el código recibido"
              className="input-campo"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              required
            />
            <button className="boton-principal" onClick={verificarCodigo}>
              Verificar Código
            </button>
            {/* Botón para reenviar código */}
            <button
              className="boton-secundario"
              onClick={reenviarCodigo}
              style={{ marginTop: "1rem" }}
              disabled={reenviando}
            >
              {reenviando ? "Reenviando..." : "¿No recibiste el código? Reenviar"}
            </button>
          </div>
        )}

        {paso === 3 && (
          <div className="form-box">
            <input
              type="password"
              placeholder="Nueva Contraseña"
              className="input-campo"
              value={nuevaContrasena}
              onChange={(e) => setNuevaContrasena(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirmar Contraseña"
              className="input-campo"
              value={confirmarContrasena}
              onChange={(e) => setConfirmarContrasena(e.target.value)}
              required
            />
            <button className="boton-principal" onClick={cambiarContrasena}>
              Actualizar Contraseña
            </button>
          </div>
        )}

        {paso === 4 && (
          <div>
            <p>Contraseña cambiada exitosamente.</p>
            <Link
              to="/login"
              className="boton-principal"
              style={{
                padding: "0.9rem 1.5rem",
                textDecoration: "none",
                display: "inline-block",
                marginTop: "1rem",
              }}
            >
              Ir a Iniciar Sesión
            </Link>
          </div>
        )}
      </section>

      {/* Contacto / Pie de página */}
      <section className="contacto">
        <div className="contenedor-contacto">
          <div className="info-contacto">
            <h2>Contáctanos</h2>
            <p>📍 UTSC, Ciudad de Santa Catarina, Nuevo León</p>
            <p>📞 (52) 81 1234 5678</p>
            <p>✉️ humbre.hospital@gmail.com</p>
            <p>⏰ Siempre para ti</p>
          </div>
        </div>
      </section>
    </>
  );
}
