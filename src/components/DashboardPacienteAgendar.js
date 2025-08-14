import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/DashboardPacienteAgendar.css';
import CryptoJS from 'crypto-js'; // Añadido import para CryptoJS

// Configuración de encriptación (debe coincidir con el backend)
const encryptionKey = CryptoJS.enc.Utf8.parse("1234567890123456");
const encryptionIV = CryptoJS.enc.Utf8.parse("1234567890123456");

// Función para encriptar (añadida)
const encryptData = (data) => {
  if (!data) return data;
  return CryptoJS.AES.encrypt(
    CryptoJS.enc.Utf8.parse(data),
    encryptionKey,
    {
      iv: encryptionIV,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }
  ).toString();
};

export default function DashboardPacienteAgendar() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [fechaMinima, setFechaMinima] = useState('');
  const [doctores, setDoctores] = useState([]);
  const [agendas, setAgendas] = useState([]);
  const [horariosDisponibles, setHorariosDisponibles] = useState([]);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));

  const [formData, setFormData] = useState({
    idDoctor: '',
    fechaCita: '',
    horaCita: '',
    estadoCita: 'Pendiente'
  });

  // ✅ Corregida para obtener día de la semana en hora local
  function formatearDiaSemana(fechaStr) {
    const partes = fechaStr.split('-');
    const anio = parseInt(partes[0]);
    const mes = parseInt(partes[1]) - 1; // JavaScript cuenta los meses desde 0
    const dia = parseInt(partes[2]);

    const fecha = new Date(anio, mes, dia);
    const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return dias[fecha.getDay()];
  }

  // Fecha mínima para el input date
  useEffect(() => {
    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    const fechaLocal = `${año}-${mes}-${dia}`;
    setFechaMinima(fechaLocal);
    
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target) && !e.target.classList.contains('user-menu-btn')) {
        setMenuVisible(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  // Cargar lista de doctores
  useEffect(() => {
    fetch('https://localhost:44364/api/Doctor')
      .then(res => res.json())
      .then(data => setDoctores(data))
      .catch(err => console.error(err));
  }, []);

  // Cargar agendas del doctor seleccionado
  useEffect(() => {
    if (!formData.idDoctor) {
      setAgendas([]);
      setHorariosDisponibles([]);
      return;
    }

    fetch(`https://localhost:44364/api/Agenda/doctor/${formData.idDoctor}`)
      .then(res => res.json())
      .then(data => setAgendas(data))
      .catch(err => console.error(err));
  }, [formData.idDoctor]);

  // ✅ Filtrar horarios disponibles (ya corregido para evitar desfases de día)
  useEffect(() => {
    if (!formData.fechaCita || agendas.length === 0) {
      setHorariosDisponibles([]);
      return;
    }

    const diaSemana = formatearDiaSemana(formData.fechaCita);

    const disponibles = agendas
      .filter(agenda => agenda.diaSemana === diaSemana)
      .filter(agenda => !agenda.citas.some(cita => cita.fechaCita === formData.fechaCita))
      .map(agenda => agenda.horario);

    setHorariosDisponibles(disponibles);
  }, [formData.fechaCita, agendas]);

  const toggleMenu = () => setMenuVisible(!menuVisible);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const [idPaciente, setIdPaciente] = useState(null);

  useEffect(() => {
    if (!usuarioLogueado?.idUsuario) return;

    fetch(`https://localhost:44364/api/Paciente/PorUsuario/${usuarioLogueado.idUsuario}`)
      .then(res => res.json())
      .then(data => {
        console.log("ID Paciente:", data);
        setIdPaciente(data);
      })
      .catch(err => {
        console.error("Error al obtener ID del paciente:", err);
      });
  }, [usuarioLogueado]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.idDoctor || !formData.fechaCita || !formData.horaCita) {
      alert('Por favor completa todos los campos.');
      return;
    }

    const diaSemana = formatearDiaSemana(formData.fechaCita);

    const agendaSeleccionada = agendas.find(
      a => a.diaSemana === diaSemana && a.horario === formData.horaCita
    );

    if (!agendaSeleccionada) {
      alert("No se encontró una agenda disponible para ese horario.");
      return;
    }

    const payload = {
      idPaciente: idPaciente,
      idDoctor: parseInt(formData.idDoctor),
      idAgenda: agendaSeleccionada.idAgenda,
      tipoServicio: encryptData(doctores.find(d => d.idDoctor === parseInt(formData.idDoctor))?.especialidad || 'consulta'), // Añadido encrypt
      fechaCita: formData.fechaCita,
      horaCita: formData.horaCita,
      estadoCita: encryptData(formData.estadoCita) // Añadido encrypt
    };

    try {
      const response = await fetch('https://localhost:44364/api/Cita', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert("Cita agendada exitosamente.");
        navigate("/dashboard-paciente");
      } else {
        const error = await response.text();
        alert("Error al agendar cita: " + error);
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión.");
    }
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

      <div className="formulario-creacion">
        <h2>Agendar Cita</h2>
        <form className="registro-form" onSubmit={handleSubmit}>
          <label>Paciente</label>
          <input type="text" value={idPaciente ?? 'Cargando...'} disabled />

          <label htmlFor="idDoctor">Doctor</label>
          <select name="idDoctor" value={formData.idDoctor} onChange={handleChange} required>
            <option value="">Seleccione un doctor</option>
            {doctores.map(doc => (
              <option key={doc.idDoctor} value={doc.idDoctor}>
                {doc.nombre} {doc.apellido} - {doc.especialidad}
              </option>
            ))}
          </select>

          <label htmlFor="fechaCita">Fecha</label>
          <input
            type="date"
            name="fechaCita"
            min={fechaMinima}
            value={formData.fechaCita}
            onChange={handleChange}
            required
          />

          <label htmlFor="horaCita">Hora Disponible</label>
          <select
            name="horaCita"
            value={formData.horaCita}
            onChange={handleChange}
            required
            disabled={horariosDisponibles.length === 0}
          >
            <option value="">Seleccione una hora</option>
            {horariosDisponibles.map((hora, index) => (
              <option key={index} value={hora}>{hora}</option>
            ))}
          </select>

          <button type="submit" className="btn-crear-cuenta">Agendar Cita</button>
        </form>
      </div>
    </>
  );
}
