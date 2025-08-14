// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importa los componentes (ajusta rutas si necesario)
import RutaProtegida from './components/RutaProtegida';

import Login from './components/Inicio';
import Inicio from './components/Login';
import CrearUsuario from './components/CrearUsuario';
import RecuperarUsuario from './components/RecuperarUsuario';
import Especialidades from './components/Especialidades';
import VistaDoctores from './components/VistaDoctores';

import DashboardPaciente from './components/DashboardPaciente';
import DashboardPacienteActualizar from './components/DashboardPacienteActualizar';
import DashboardPacienteAgendar from './components/DashboardPacienteAgendar';
import DashboardPacienteVerAgenda from './components/DashboardPacienteVerAgenda';

import RegistroDoctor from './components/RegistroDoctor';
import DashboardDoctor from './components/DashboardDoctor';
import RegistroAdmin from './components/RegistroAdmin';
import DashboardAdmin from './components/DashboardAdmin';
import AgendaDoctor from './components/AgendaDoctor';
import VerificarCodigoLogin from './components/VerificarCodigoLogin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} /> {/* Página principal */}
        <Route path="/inicio" element={<Inicio />} />

        <Route path="/vista-doctores" element={<VistaDoctores />} />
        <Route path="/especialidades" element={<Especialidades />} />

        <Route path="/login" element={<Login />} />
        <Route path="/verificar-codigo" element={<VerificarCodigoLogin />} />
        <Route path="/crear-usuario" element={<CrearUsuario />} />
        <Route path="/recuperar" element={<RecuperarUsuario />} />
        <Route path="/dashboard-paciente" element={<RutaProtegida><DashboardPaciente /></RutaProtegida>} />
        <Route path="/actualizar-datos" element={<DashboardPacienteActualizar />} />
        <Route path="/agendar-cita" element={<DashboardPacienteAgendar />} />
        <Route path="/ver-agenda" element={<DashboardPacienteVerAgenda />} />
        <Route path="/dashboard-doctor" element={<DashboardDoctor />} />

        <Route path="/registro-doctor" element={<RegistroDoctor />} />
        <Route path="/registro-admin" element={<RegistroAdmin />} />
        <Route path="/dashboard-admin" element={<DashboardAdmin />} />
        <Route path="/doctor/agenda" element={<AgendaDoctor />} />


      </Routes>
    </Router>
  );
}

export default App;
