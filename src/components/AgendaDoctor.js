import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AgendaDoctor.css';

export default function AgendaDoctor() {
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(true);
  const [agenda, setAgenda] = useState([]);
  const [error, setError] = useState(null);

  // Para crear rango horario
  const [diaSemana, setDiaSemana] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFin, setHoraFin] = useState('');
  const [intervalo, setIntervalo] = useState(30);

  // Obtener usuario logueado
  const usuario = JSON.parse(localStorage.getItem('usuarioLogueado'));
  const [idDoctor, setIdDoctor] = useState(null);

  // Función para formatear hora en formato AM/PM
  function formatearHora(hora24) {
    if (!hora24) return '-';
    const [hora, minutos] = hora24.split(':');
    const h = parseInt(hora, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hora12 = ((h + 11) % 12) + 1;
    return `${hora12}:${minutos} ${ampm}`;
  }

  // Obtener idDoctor desde usuario
  useEffect(() => {
    if (!usuario || usuario.idRol !== 2) {
      alert('No tienes acceso a esta página.');
      navigate('/');
      return;
    }

    async function fetchIdDoctor() {
      try {
        const res = await fetch(`https://localhost:44364/api/Doctor/PorUsuario/${usuario.idUsuario}`);
        if (!res.ok) throw new Error('No se pudo obtener el ID del doctor');
        const id = await res.json();
        setIdDoctor(id);
      } catch (err) {
        setError(err.message);
        setCargando(false);
      }
    }

    fetchIdDoctor();
  }, [usuario, navigate]);

  // Cargar agenda
  useEffect(() => {
    if (!idDoctor) return;

    async function fetchAgenda() {
      setCargando(true);
      try {
        const res = await fetch(`https://localhost:44364/api/Agenda/doctor/${idDoctor}`);
        if (!res.ok) throw new Error('Error al cargar la agenda');
        const data = await res.json();
        setAgenda(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    }

    fetchAgenda();
  }, [idDoctor]);

  const diasValidos = [
    'Domingo' , 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
  ];

  const handleCrearRango = async () => {
    const diaSemanaCorregido = diaSemana.trim();

    if (!diasValidos.includes(diaSemanaCorregido)) {
      alert('Selecciona un día válido');
      return;
    }
    if (!horaInicio || !horaFin || Number(intervalo) <= 0) {
      alert('Completa todos los campos correctamente');
      return;
    }
    if (horaFin <= horaInicio) {
      alert('La hora de fin debe ser mayor que la hora de inicio');
      return;
    }
    if (!idDoctor) {
      alert('No se pudo determinar el ID del doctor.');
      return;
    }

    try {
      const payload = {
        IdDoctor: idDoctor,
        DiaSemana: diaSemanaCorregido,
        HoraInicio: horaInicio + ':00',
        HoraFin: horaFin + ':00',
        IntervaloMinutos: Number(intervalo)
      };

      const res = await fetch('https://localhost:44364/api/Agenda/CrearRango', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText);
      }

      alert('Rango de horarios creado con éxito');
      setDiaSemana('');
      setHoraInicio('');
      setHoraFin('');
      setIntervalo(30);

      // Refrescar agenda
      const res2 = await fetch(`https://localhost:44364/api/Agenda/doctor/${idDoctor}`);
      const data2 = await res2.json();
      setAgenda(data2);
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  if (cargando) return <div className="cargando">Cargando agenda...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo">
            <a href="/dashboard-doctor">
              <img src="/assets/logo.png" alt="logo" className="logo-img" />
            </a>
          </div>
        </nav>
      </header>

      <nav className="breadcrumb">
        <a href="/dashboard-doctor">Inicio</a> &gt; <span>Gestión de Agenda</span>
      </nav>

      <main className="agenda-container">
        <h2>Mi Agenda</h2>

        <section className="lista-agenda">
          {agenda.length === 0 && <p>No tienes horarios en tu agenda.</p>}
          {agenda.map((item) => (
            <div key={item.idAgenda} className="item-agenda">
              <p><strong>Día:</strong> {item.diaSemana}</p>
              <p><strong>Horario:</strong> {formatearHora(item.horario)}</p>
            </div>
          ))}
        </section>

        <section className="crear-rango">
          <h3>Crear nuevo rango horario</h3>

          <label>
            Día de la semana:
            <select value={diaSemana} onChange={e => setDiaSemana(e.target.value)}>
              <option value="">Selecciona un día</option>
              {diasValidos.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </label>

          <label>
            Hora inicio:
            <input type="time" value={horaInicio} onChange={e => setHoraInicio(e.target.value)} />
          </label>

          <label>
            Hora fin:
            <input type="time" value={horaFin} onChange={e => setHoraFin(e.target.value)} />
          </label>

          <label>
            Intervalo (minutos):
            <input
              type="number"
              min="1"
              value={intervalo}
              onChange={e => setIntervalo(e.target.value)}
            />
          </label>

          <button onClick={handleCrearRango}>Crear rango</button>
        </section>
      </main>
    </>
  );
}
