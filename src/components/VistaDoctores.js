import React from 'react';
import "../styles/VistaDoctores.css";


const doctores = [
  {
    nombre: 'Dra. Ana Martínez',
    especialidad: 'Cardiología',
    telefono: '555-123-4567',
    imagen: 'assets/doctores/ana_martinez.jpg',
    alt: 'Dra. Ana Martínez',
  },
  {
    nombre: 'Dr. Luis Gómez',
    especialidad: 'Pediatría',
    telefono: '555-234-5678',
    imagen: 'assets/doctores/luis_gomez.jpg',
    alt: 'Dr. Luis Gómez',
  },
  {
    nombre: 'Dra. Carmen López',
    especialidad: 'Dermatología',
    telefono: '555-345-6789',
    imagen: 'assets/doctores/carmen_lopez.jpg',
    alt: 'Dra. Carmen López',
  },
];

export default function VistaDoctores() {
  return (
    <>
      {/* Encabezado */}
      <header>
        <nav className="navbar">
          <div className="spacer"></div>
          <div className="logo">
            <a href="/login">
              <img src="/assets/logo.png" className="logo-img" alt="logo" />
            </a>
          </div>
          <div className="spacer"></div>
        </nav>
      </header>

      {/* Ruta de Navegación */}
      <nav className="breadcrumb">
          <a href="/login">Inicio</a> &gt; Vista de Doctores
      </nav>

      <main>
        {/* Sección de Doctores */}
        <section className="nuestros-doctores">
          <h2>Conoce a nuestros doctores</h2>
          <div className="contenedor-doctores">
            {doctores.map(({ nombre, especialidad, telefono, imagen, alt }) => (
              <div className="doctor" key={nombre}>
                <img src={imagen} alt={alt} />
                <h3>{nombre}</h3>
                <p>Especialidad: {especialidad}</p>
                <p>Teléfono: {telefono}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sección Contacto */}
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
      </main>
    </>
  );
}
