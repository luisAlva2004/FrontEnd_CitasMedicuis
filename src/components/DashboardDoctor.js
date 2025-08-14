import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/DashboardDoctor.css';

export default function DashboardDoctor() {
  const [menuVisible, setMenuVisible] = useState(false);
  const dropdownRef = useRef(null);

  const [citas, setCitas] = useState([]);
  const [agendas, setAgendas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);


  const toggleMenu = () => setMenuVisible(!menuVisible);
  const navigate = useNavigate();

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

  const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
  const [idDoctor, setIdDoctor] = useState(null);

  useEffect(() => {
    if (!usuario) return;

    fetch(`https://localhost:44364/api/Doctor/PorUsuario/${usuario.idUsuario}`)
      .then(res => {
        if (!res.ok) throw new Error('No se pudo obtener el doctor');
        return res.json();
      })
      .then(data => {
        console.log("Doctor obtenido:", data);
        setIdDoctor(data);
      })
      .catch(err => {
        console.error("Error al obtener ID del doctor:", err);
      });
  }, [usuario]);

  useEffect(() => {
  if (!idDoctor) return;

  async function cargarDatos() {
    try {
      const resAgendas = await fetch(`https://localhost:44364/api/Agenda/doctor/${idDoctor}`);
      if (!resAgendas.ok) throw new Error('Error cargando agendas');
      const dataAgendas = await resAgendas.json();

      const resCitas = await fetch(`https://localhost:44364/api/Cita`);
      if (!resCitas.ok) throw new Error('Error cargando citas');
      const dataCitas = await resCitas.json();

      const hoy = new Date();
      const año = hoy.getFullYear();
      const mes = String(hoy.getMonth() + 1).padStart(2, '0');
      const dia = String(hoy.getDate()).padStart(2, '0');
      const fechaLocal = `${año}-${mes}-${dia}`;
      const citasFiltradas = dataCitas.filter(cita =>
        cita.idDoctor === idDoctor &&
        cita.fechaCita === fechaLocal
      ).map(cita => ({
        id: cita.idCita,
        hora: cita.horaCita,
        estado: cita.estadoCita || 'Pendiente',
        idPaciente: cita.idPaciente,
        idAgenda: cita.idAgenda,
        fecha: cita.fechaCita,
        tipoServicio: cita.tipoServicio
      }));
      setAgendas(dataAgendas);
      setCitas(citasFiltradas);
      setCargando(false);
    } catch (error) {
      setError(error.message);
      setCargando(false);
    }
  }

  cargarDatos();
}, [idDoctor]);

  if (cargando) return <div className="cargando">Cargando datos...</div>;
  if (error) return <div className="error">{error}</div>;

const completarCita = async (index) => {
  const citaSeleccionada = citas[index];

  try {
    const res = await fetch(`https://localhost:44364/api/Cita/${citaSeleccionada.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idCita: citaSeleccionada.id,
        idPaciente: citaSeleccionada.idPaciente, // debes incluir este dato
        idDoctor: idDoctor,
        idAgenda: citaSeleccionada.idAgenda, // si no lo tienes, deberás obtenerlo antes
        tipoServicio: citaSeleccionada.tipoServicio || "consulta",
        fechaCita: citaSeleccionada.fecha,
        horaCita: citaSeleccionada.hora,
        estadoCita: "Confirmada",
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      alert("Error al confirmar cita: " + err);
      return;
    }

    // Actualizar estado localmente
    const nuevasCitas = [...citas];
    nuevasCitas[index].estado = "Confirmada";
    setCitas(nuevasCitas);
    alert("Cita confirmada correctamente.");
  } catch (error) {
    console.error("Error al confirmar cita:", error);
    alert("Error al conectar con el servidor.");
  }
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo">
            <img src="/assets/logo.png" className="logo-img" alt="Logo" />
          </div>
          <div className="user-menu-container">
            <button className="user-menu-btn" onClick={toggleMenu}>☰</button>
            <div ref={dropdownRef} className={`user-dropdown ${menuVisible ? '' : 'oculto'}`}>
              <a href="/inicio">Cerrar sesión</a>
            </div>
          </div>
        </nav>
      </header>

      <main className="dashboard">
        {/* RESUMEN GENERAL */}
        <section className="resumen">
          <div className="card">
            <h3>Citas de hoy</h3>
            <p id="total-citas">{citas.length}</p>
          </div>
          <div className="card">
            <h3>Estado actual</h3>
            <p id="estado-doctor">Disponible</p>
          </div>
          <div className="card">
            <h3>Próxima consulta</h3>
            <p id="proxima-cita">{citas[0]?.hora} - {citas[0]?.paciente}</p>
          </div>
        </section>

        {/* LISTA DE CITAS DEL DÍA */}
        <section className="citas">
          <h2>Citas del Día</h2>
          {citas.length === 0 ? (
            <p>No hay citas programadas para hoy.</p>
          ) : (
            <table className="tabla-citas">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {citas.map((cita, index) => (
                  <tr key={cita.id}>
                    <td>{cita.hora}</td>
                    <td>{cita.paciente}</td>
                    <td>
                      <span className={`estado ${cita.estado.toLowerCase()}`}>
                        {cita.estado}
                      </span>
                    </td>
                    <td>
                      {cita.estado.toLowerCase() === 'pendiente' ? (
                        <button onClick={() => completarCita(index)}>Confirmar</button>
                      ) : (
                        <span>✔️</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {/* HORARIOS DEL DOCTOR */}
        <section className="horarios">
          <h2>Horarios Disponibles</h2>
          {agendas.length === 0 ? (
            <p>No tienes horarios disponibles. Por favor, crea tu agenda.</p>
          ) : (
            <div className="lista-horarios">
              {agendas.map(agenda => (
                <div key={agenda.idAgenda} className="horario">
                  <span>{agenda.diaSemana}: {agenda.horario}</span>
                  {/*<button>Editar</button>*/}
                </div>
              ))}
            </div>
          )}
          <button
            onClick={() => navigate('/doctor/agenda')}
            className="btn-gestion-agenda"
            style={{
              marginTop: '1rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#2563eb'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = '#3b82f6'}
          >
            Gestionar Agenda
          </button>
        </section>
      </main>

      <section className="contacto">
        <div className="contenedor-contacto">
          <div className="info-contacto">
            <h2>¿Pasó algo, Doc? ¡Contáctanos!</h2>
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
