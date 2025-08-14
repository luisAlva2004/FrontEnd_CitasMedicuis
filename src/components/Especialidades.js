import React from 'react';
import "../styles/Especialidades.css";

const especialidades = [
  {
    titulo: 'Neonatología',
    imagen: 'assets/especialidades/neonatologia.jpg',
    descripcion: 'Se enfoca en la atención médica de los recién nacidos, especialmente los que requieren cuidados intensivos o especiales.',
    lista: [
      'Control del desarrollo y crecimiento del recién nacido.',
      'Diagnóstico y tratamiento de enfermedades congénitas.',
      'Cuidados en unidades de terapia intensiva neonatal (UTIN).',
    ],
    consejo: 'Es vital llevar al bebé a revisiones frecuentes para detectar a tiempo cualquier problema.',
  },
  {
    titulo: 'Pediatría',
    imagen: 'assets/especialidades/pediatria.jpg',
    descripcion: 'Se enfoca en la salud integral de los niños desde el nacimiento hasta la adolescencia.',
    lista: [
      'Vacunación y prevención de enfermedades.',
      'Tratamiento de infecciones comunes.',
      'Apoyo en el desarrollo físico y emocional.',
    ],
    consejo: 'Un seguimiento pediátrico asegura un crecimiento sano y previene complicaciones futuras.',
  },
  {
    titulo: 'Geriatría',
    imagen: 'assets/especialidades/geriatria.jpg',
    descripcion: 'Se dedica al cuidado de la salud de los adultos mayores, buscando mejorar su calidad de vida.',
    lista: [
      'Manejo de enfermedades crónicas como diabetes e hipertensión.',
      'Prevención de caídas y deterioro cognitivo.',
      'Apoyo en la nutrición y actividad física adecuada.',
    ],
    consejo: 'Visitas regulares ayudan a mantener la independencia y bienestar.',
  },
];

export default function Especialidades() {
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

      {/* Ruta de navegación */}
      <nav className="breadcrumb">
          <a href="/login">Inicio</a> &gt; Especialidad
      </nav>

      <main>
        {/* Especialidades */}
        <section className="especialidades">
          <h2>Especialidades por grupos de edad</h2>
          <div className="contenedor-especialidades">
            {especialidades.map((item) => (
              <div className="especialidad" key={item.titulo}>
                <h3>{item.titulo}</h3>
                <img src={item.imagen} alt={item.titulo} />
                <p>{item.descripcion}</p>
                <ul>
                  {item.lista.map((punto, idx) => (
                    <li key={idx}>{punto}</li>
                  ))}
                </ul>
                <p><strong>Consejo:</strong> {item.consejo}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contacto */}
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
                <textarea placeholder="Tu mensaje" rows="4" />
                <button type="submit">Enviar mensaje</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
