import React, { useState, useEffect, useRef, useCallback } from 'react';
import '../styles/DashboardPacienteVerAgenda.css';

export default function VerAgenda() {
  const [menuVisible, setMenuVisible] = useState(false);
  const dropdownRef = useRef(null);

  const [filtroFecha, setFiltroFecha] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [citas, setCitas] = useState([]);
  const [citasFiltradas, setCitasFiltradas] = useState([]);

  const [idPaciente, setIdPaciente] = useState(null);

  const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));

  useEffect(() => {
    if (!usuario) return;

    fetch(`https://localhost:44364/api/Paciente/PorUsuario/${usuario.idUsuario}`)
      .then(res => {
        if (!res.ok) throw new Error('Paciente no encontrado');
        return res.json();
      })
      .then(data => {
        console.log("Paciente obtenido:", data);
        setIdPaciente(data);
      })
      .catch(err => {
        console.error('Error al obtener IdPaciente:', err);
        setIdPaciente(null);
      });
  }, [usuario]);

  const [doctores, setDoctores] = useState([]);

  useEffect(() => {
    fetch('https://localhost:44364/api/Doctor')
      .then(res => res.json())
      .then(data => setDoctores(data))
      .catch(err => console.error('Error al cargar doctores:', err));
  },[]);

  useEffect(() => {
    if (!idPaciente) return;

    fetch(`https://localhost:44364/api/Cita/paciente/${idPaciente}`)
      .then(res => res.json())
      .then(data => {
        const citasFormateadas = data.map(cita => ({
          id: cita.idCita,
          paciente: cita.idPaciente,
          doctor: cita.idDoctor,
          servicio: cita.tipoServicio,
          fecha: cita.fechaCita,
          hora: cita.horaCita,
          estado: cita.estadoCita
        }));
        setCitas(citasFormateadas);
        setCitasFiltradas(citasFormateadas);
      })
      .catch(err => {
        console.error("Error al cargar las citas:", err);
        setCitas([]);
        setCitasFiltradas([]);
      });
  }, [idPaciente]);

  const toggleMenu = () => setMenuVisible(!menuVisible);

  const limpiarFiltros = () => {
    setFiltroFecha('');
    setFiltroEstado('');
    setCitasFiltradas(citas);
  };

  const filtrarCitas = useCallback(() => {
    const filtradas = citas.filter((cita) => {
      const fechaCitaSoloFecha = cita.fecha ? cita.fecha.substring(0, 10) : '';
      const coincideFecha = !filtroFecha || fechaCitaSoloFecha === filtroFecha;
      const coincideEstado = !filtroEstado || cita.estado === filtroEstado;
      return coincideFecha && coincideEstado;
    });
    setCitasFiltradas(filtradas);
  }, [citas, filtroFecha, filtroEstado]);

  useEffect(() => {
    filtrarCitas();
  }, [filtrarCitas]);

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

      <div className="historial-citas-container">
        <h2>Historial de Citas</h2>

        {/* Filtros */}
        <div className="filtros-citas">
          <input
            type="date"
            value={filtroFecha}
            onChange={(e) => setFiltroFecha(e.target.value)}
          />

          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="Confirmada">Confirmada</option>
            {/*<option value="cancelada">Cancelada</option>
            <option value="finalizada">Finalizada</option>*/}
            <option value="Pendiente">Pendiente</option>
          </select>

          {/*<button className="btn-filtrar" onClick={filtrarCitas}>Buscar</button>
          <button className="btn-limpiar" onClick={limpiarFiltros}>Limpiar</button>*/}
        </div>

        {/* Tabla de citas */}
        <table className="tabla-citas">
          <thead>
            <tr>
              <th>ID Cita</th>
              <th>ID Paciente</th>
              <th>Doctor</th>
              <th>Tipo de Servicio</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {citasFiltradas.length > 0 ? (
              citasFiltradas.map((cita) => (
                <tr key={cita.id}>
                  <td>{cita.id}</td>
                  <td>{cita.paciente}</td>
                  <td>{doctores.find(d => d.idDoctor === cita.doctor) ? `${doctores.find(d => d.idDoctor === cita.doctor).nombre} ${doctores.find(d => d.idDoctor === cita.doctor).apellido}`: `ID ${cita.doctor}`}</td>
                  <td>{cita.servicio}</td>
                  <td>{cita.fecha}</td>
                  <td>{cita.hora}</td>
                  <td>{cita.estado}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No se encontraron citas.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <section className="contacto">
        <div className="contenedor-contacto">
          <div className="info-contacto">
            <h2>Contáctanos</h2>
            <p>📍 UTSC, Ciudad de Santa Catarina, Nuevo León</p>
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
