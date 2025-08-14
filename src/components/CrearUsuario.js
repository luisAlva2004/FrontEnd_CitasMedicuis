// src/components/CrearUsuario.js
import React, {useEffect, useRef, useState } from "react";
import { useNavigate } from 'react-router-dom';
import "../styles/CrearUsuario.css";

export default function CrearUsuario() {

  const fechaRef = useRef();
  const navigate = useNavigate();

  //Guarda las instancias por defecto del formulario
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    correo: "",
    direccion: "",
    FechaNacimiento: "",
    genero: "",
    peso: "",
    estatura: "",
    edad: "",
    contraseña: "",
  });

  useEffect(() => {
    const hoy = new Date().toISOString().split("T")[0];
    if (fechaRef.current) {
      fechaRef.current.max = hoy;
    }
  }, []);

  //handleChange guarda los valores ingresados en los inputs del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //Funcion para calcular la edad de manera automatica
  const calcularEdad = (fechaNacimiento) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const m = hoy.getMonth() - nacimiento.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    return edad;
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

  //Esta funcion asigna la edad calculada a la columna "Edad" y empieza la conexion a la API registrarPaciente
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.correo !== formData.correoConfirm) {
    alert("Los correos electrónicos no coinciden.");
    return;
  }

    if (!esContrasenaCoherente(formData.contraseña)) {
    setErrorPassword(
      "La contraseña no debe contener patrones repetidos ni palabras comunes como '123456', 'password', etc."
    );
    return;
  } else {
    setErrorPassword("");
  }

    
    const edadCalculada = calcularEdad(formData.FechaNacimiento)
    const payload = {
      ...formData,
      edad: edadCalculada
    };

    try {
      const response = await fetch("https://localhost:44364/api/User/RegistrarPaciente", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
      // Simula lo que sabrías del paciente
      const usuarioLogueado = {
        idUsuario: Date.now(), // ID temporal simulado (si el backend no lo devuelve)
        correo: payload.correo,
        nombre: payload.nombre,
        idRol: 3 // suponiendo que 3 es paciente
      };

      // Guardar en localStorage
      localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioLogueado));

      alert("Cuenta creada correctamente.");
      navigate("/dashboard-paciente"); // redirige al dashboard
    } else {
      const error = await response.text();
      alert("Error al crear la cuenta: " + error);
    }
  } catch (err) {
    console.error(err);
    alert("Hubo un error al conectar con el servidor.");
  }
};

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
      <a href="/login">Inicio</a> &gt; <a href="/inicio">Acceder a mi cuenta</a> &gt;{" "}
      <span>Crear cuenta de Paciente</span>
    </nav>

    <section className="formulario-creacion">
      <h2>Registrarse Como Paciente</h2>

      <form className="registro-form" onSubmit={handleSubmit}>
        <label className="subtitulo">Datos Personales:</label>

        <input
          name="nombre"
          type="text"
          placeholder="Nombres"
          pattern="^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{2,50}$"
          title="Solo letras, entre 2 y 50 caracteres"
          onChange={handleChange}
          required
        />

        <input
          name="apellido"
          type="text"
          placeholder="Apellidos"
          pattern="^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{2,50}$"
          title="Solo letras, entre 2 y 50 caracteres"
          onChange={handleChange}
          required
        />

        <input
          name="telefono"
          type="tel"
          placeholder="Teléfono"
          pattern="^[0-9]{10}$"
          title="Debe tener exactamente 10 dígitos"
          onChange={handleChange}
          required
        />
        <small>Te enviaremos un SMS para confirmar tu solicitud de cita</small>

        <input
          type="email"
          name="correo"
          placeholder="Correo Electrónico"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="correoConfirm"
          placeholder="Repetir Correo"
          onChange={handleChange}
          required
        />

        <small>
          La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial.
        </small>
        <input
          type="password"
          name="contraseña"
          placeholder="Crea tu contraseña"
          pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$"
          title="Mínimo 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial"
          onChange={handleChange}
          required
        />
        {errorPassword && <small style={{color:"red"}}>{errorPassword}</small>}
        <small>Lo usaremos para contactarte en caso de que sea necesario</small>

        <input
          type="text"
          name="direccion"
          placeholder="Dirección"
          minLength={5}
          maxLength={100}
          onChange={handleChange}
        />

        <label className="subtitulo">Fecha de Nacimiento</label>
        <input
          name="FechaNacimiento"
          type="date"
          className="input-fecha"
          ref={fechaRef}
          onChange={handleChange}
          min="1930-01-01"
          max={new Date().toISOString().split("T")[0]}
          required
        />

        <label className="subtitulo">Datos Físicos:</label>
        <div className="genero">
          <label>
            <input type="radio" name="genero" value="masculino" onChange={handleChange} required /> Masculino
          </label>
          <label>
            <input type="radio" name="genero" value="femenino" onChange={handleChange} required /> Femenino
          </label>
        </div>

        <div className="peso-estatura">
          <input
            type="number"
            name="peso"
            placeholder="Peso (Kilogramos)"
            min="1"
            max="300"
            title="Peso entre 1 y 300 kg"
            onChange={handleChange}
          />
          <input
            type="number"
            name="estatura"
            placeholder="Estatura (Centímetros)"
            min="17"
            max="250"
            title="Estatura entre 40 y 250 cm"
            onChange={handleChange}
          />
        </div>

        <label className="terminos">
          <input type="checkbox" required />
          Confirmo que soy mayor de 18 años, además de aceptar la política de
          privacidad junto con los términos y condiciones de uso.
        </label>

        <button type="submit" className="btn-crear-cuenta">
          Crear Mi Cuenta
        </button>
      </form>
    </section>
  </>
);

}
