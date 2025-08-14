import React, { useState, useEffect, useRef } from 'react';
import '../styles/DashboardPaciente.css';
import { useNavigate } from 'react-router-dom';

export default function DashboardPaciente() {
  const [menuVisible, setMenuVisible] = useState(false);
  const dropdownRef = useRef(null);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("usuarioLogueado");
    navigate("/inicio");
  };

  const toggleMenu = () => {
    setMenuVisible((prev) => !prev);
  };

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

  const [nombrePaciente, setNombrePaciente] = useState('');
  const [idPaciente, setIdPaciente] = useState(null);
  const [proximaCita, setProximaCita] = useState(null);

  useEffect(() => {
    async function fetchDatos() {
      try {
        const usuarioStr = localStorage.getItem("usuarioLogueado");
        if (!usuarioStr) {
          console.warn("No hay usuario logueado");
          return;
        }

        const usuario = JSON.parse(usuarioStr);
        const idUsuario = usuario.idUsuario;
        console.log("ID Usuario:", idUsuario);

        // ✅ Obtener datos del paciente por ID del usuario
        const resPaciente = await fetch(`https://localhost:44364/api/Paciente/PorUsuario/${idUsuario}`);
        if (!resPaciente.ok) throw new Error("No se pudo obtener los datos del paciente");
        const dataPaciente = await resPaciente.json();

        setNombrePaciente(dataPaciente.nombre);

        // ⚠️ Asegúrate que el idPaciente no sea null
        if (!dataPaciente) {
          console.error("idPaciente es null");
          setProximaCita(null);
          return;
        }

        setIdPaciente(dataPaciente);
        console.log("ID Paciente:", dataPaciente)

        // ✅ Ahora se usa idPaciente correctamente para la cita
        const resCita = await fetch(`https://localhost:44364/api/Cita/paciente/${dataPaciente}/proxima`);
        if (!resCita.ok) {
          console.log("No hay próxima cita");
          setProximaCita(null);
          return;
        }

        const dataCita = await resCita.json();
        console.log("Próxima cita:", dataCita);
        setProximaCita(dataCita);

      } catch (error) {
        console.error("Error al cargar datos:", error);
        setProximaCita(null);
      }
    }

    fetchDatos();
  }, []);

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo">
            <img src="/assets/logo.png" className="logo-img" alt="Logo" />
          </div>

          <div className="user-menu-container">
            <button className="user-menu-btn" onClick={toggleMenu}>☰</button>
            <div
              ref={dropdownRef}
              className={`user-dropdown ${menuVisible ? '' : 'oculto'}`}
              id="userDropdown"
            >
              <a href="/actualizar-datos">Actualizar datos</a>
              <a href="/inicio" onClick={handleLogout}>Cerrar sesión</a>
            </div>
          </div>
        </nav>
      </header>

      <div className="dashboard-panel">
        <div className="perfil-paciente">
          <img src="/assets/paciente.PNG" alt="Paciente" className="avatar-paciente" />
          <div>
            <h2>Bienvenido, <span id="nombrePaciente">{nombrePaciente}</span></h2>
            <p className="subtitulo">Estamos aquí para cuidar de ti.🩺</p>
            <p>Tu ID de paciente es: {idPaciente ?? 'No disponible'}</p>
          </div>
        </div>

        <div className="dashboard-info">
          <div className="cita-proxima">
            <h3>Próxima Cita</h3>
            {proximaCita ? (
              <>
                <p><strong>Fecha:</strong> {proximaCita.fechaCita}</p>
                <p><strong>Hora:</strong> {proximaCita.horaCita}</p>
                <p><strong>Tipo de Servicio:</strong> {proximaCita.tipoServicio}</p>
                <p><strong>Estado:</strong> {proximaCita.estadoCita}</p>
              </>
            ) : (
              <p>No tienes ninguna cita programada.</p>
            )}
          </div>

          <div className="avisos">
            <h3>Avisos</h3>
            <ul>
              <li>Recuerda llegar 10 minutos antes de tu cita.</li>
              <li>Mantén tu información de contacto actualizada.</li>
            </ul>
          </div>
        </div>

        <div className="dashboard-opciones">
          <button onClick={() => window.location.href = "/agendar-cita"} className="dashboard-btn">
            Agendar Cita
          </button>
          <button onClick={() => window.location.href = "/ver-agenda"} className="dashboard-btn">
            Ver Historial
          </button>
        </div>
      </div>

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
