import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/RegistroDoctor.css";

export default function RegistroDoctor() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));

  const [formData, setFormData] = useState({
    correo: "",
    contraseña: "",
    nombre: "",
    apellido: "",
    edad: "",
    especialidad: "",
    telefono: "",
  });

  useEffect(() => {
    if (!usuarioLogueado || usuarioLogueado.idRol !== 1) {
      alert("No tienes permiso para acceder a esta página.");
      navigate("/");
    } else {
      setLoading(false); // Usuario válido, mostrar contenido
    }
  }, [usuarioLogueado, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!esContrasenaCoherente(formData.contraseña)) {
    setErrorPassword(
      "La contraseña no debe contener patrones repetidos ni palabras comunes como '123456', 'password', etc."
    );
    return;
  } else {
    setErrorPassword("");
  }

    try {
      const response = await fetch(
        "https://localhost:44364/api/Doctor/Registrar",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        alert("Doctor registrado correctamente.");
        navigate("/dashboard-admin");
      } else {
        const error = await response.text();
        alert("Error al registrar doctor: " + error);
      }
    } catch (error) {
      console.error(error);
      alert("Error de red o del servidor");
    }
  };

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "1.5rem",
          fontWeight: "bold",
          color: "#2e7d6f",
          backgroundColor: "#f9fdfd",
        }}
      >
        Cargando...
      </div>
    );
  }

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
        </nav>
      </header>

      <nav className="breadcrumb">
        <a href="/login">Inicio</a> &gt;{" "}
        <a href="/dashboard-admin">Panel Admin</a> &gt;{" "}
        <span>Registrar Doctor</span>
      </nav>

      <section className="formulario-creacion">
        <h2>Registrar Nuevo Doctor</h2>

        <form className="registro-form" onSubmit={handleSubmit}>
          <label className="subtitulo">Datos de Usuario:</label>

          <input
            name="correo"
            type="email"
            placeholder="Correo Electrónico"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="contraseña"
            placeholder="Contraseña"
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$"
            title="Mínimo 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial"
            onChange={handleChange}
            required
          />
          {errorPassword && <small style={{color:"red"}}>{errorPassword}</small>}

          <label className="subtitulo">Datos Personales:</label>

          <input
            name="nombre"
            type="text"
            placeholder="Nombre"
            pattern="^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{2,50}$"
            title="Solo letras, entre 2 y 50 caracteres"
            onChange={handleChange}
            required
          />

          <input
            name="apellido"
            type="text"
            placeholder="Apellido"
            pattern="^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{2,50}$"
            title="Solo letras, entre 2 y 50 caracteres"
            onChange={handleChange}
            required
          />

          <input
            name="edad"
            type="number"
            placeholder="Edad"
            min="18"
            max="120"
            onChange={handleChange}
          />

          <input
            name="especialidad"
            type="text"
            placeholder="Especialidad"
            onChange={handleChange}
          />

          <input
            name="telefono"
            type="tel"
            placeholder="Teléfono"
            pattern="^[0-9]{10}$"
            title="Debe tener exactamente 10 dígitos"
            onChange={handleChange}
          />

          <button type="submit" className="btn-crear-cuenta">
            Registrar Doctor
          </button>
        </form>
      </section>
    </>
  );
}
