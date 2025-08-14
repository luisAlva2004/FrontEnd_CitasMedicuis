// src/components/ActualizarPaciente.js
import React, { useRef, useState, useEffect } from 'react';
import '../styles/DashboardPacienteActualizar.css';

export default function DashboardPacienteActualizar() {
  const [menuVisible, setMenuVisible] = useState(false);
  const dropdownRef = useRef(null);

  const toggleMenu = () => setMenuVisible(prev => !prev);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !e.target.classList.contains('user-menu-btn')
      ) {
        setMenuVisible(false);
      }
    };
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se puede manejar la actualización con API
    alert("Datos enviados correctamente (simulado)");
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo">
            <a href="/dashboard-paciente">
              <img src="/assets/logo.png" className="logo-img" alt="Logo" />
            </a>
          </div>

          <div className="user-menu-container">
            <button className="user-menu-btn" onClick={toggleMenu}>☰</button>
            <div
              ref={dropdownRef}
              className={`user-dropdown ${menuVisible ? '' : 'oculto'}`}
              id="userDropdown"
            >
              <a href="/dashboard-paciente">Regresar</a>
            </div>
          </div>
        </nav>
      </header>

      <section className="formulario-creacion">
        <h2>Actualizar Información del Usuario</h2>

        <form className="registro-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Nombre(s)" required />
          <input type="text" placeholder="Apellido(s)" required />
          <input type="email" placeholder="Correo electrónico" required />
          <input type="tel" placeholder="Teléfono" />
          <input type="text" placeholder="Dirección" />

          <span className="subtitulo">Actualizar Contraseña</span>
          <input type="password" placeholder="Nueva contraseña (opcional)" />
          <small>Dejar en blanco si no deseas cambiar la contraseña.</small>

          <button type="submit" className="btn-crear-cuenta">Guardar Cambios</button>
        </form>
      </section>

      <section className="contacto">
        <div className="contenedor-contacto">
          <div className="info-contacto">
            <h2>Contáctanos</h2>
            <p>📍 UTSC, Ciudad de Santa Catarina, Nuevo Leon</p>
            <p>📞 (52) 81 1234 5678</p>
            <p>✉️ humbre.hospital@gmail.com</p>
            <p>⏰ Siempre para ti</p>
          </div>
          <div className="formulario-contacto">
            <h3>¿Tienes dudas?</h3>
            <form>
              <input type="text" placeholder="Tu nombre" required />
              <input type="email" placeholder="Tu correo" required />
              <textarea placeholder="Tu mensaje" rows="4"></textarea>
              <button type="submit">Enviar mensaje</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
