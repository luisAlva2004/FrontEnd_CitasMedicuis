// src/components/Inicio.js
import React, { useEffect, useRef } from "react";
import "../styles/Inicio.css";
import { Link, useNavigate } from "react-router-dom";

export default function Inicio() {
  const percentageEl = useRef(null);
  const textEl = useRef(null);
  const statCircle = useRef(null);

  useEffect(() => {
    const dataMap = {
      doctor: {
        percentage: 75,
        text: "De los casos, un Humble Doctor acierta en su diagnóstico en la primera consulta.",
      },
      center: {
        percentage: 92,
        text: "Los Humble Centers tienen una tasa de atención oportuna del 92%.",
      },
      specialty: {
        percentage: 68,
        text: "El 68% de los pacientes encuentra una especialidad adecuada en la primera búsqueda.",
      },
    };
    

    let currentAnimation;

    const animatePercentage = (target) => {
      let count = 0;
      clearInterval(currentAnimation);

      currentAnimation = setInterval(() => {
        if (count <= target) {
          if (percentageEl.current) percentageEl.current.textContent = count + "%";
          count++;
        } else {
          clearInterval(currentAnimation);
        }
      }, 20);
    };

    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-type");
        const { percentage, text } = dataMap[type];

        statCircle.current?.classList.remove("pop");
        textEl.current?.classList.remove("fade");

        void statCircle.current?.offsetWidth;
        void textEl.current?.offsetWidth;

        animatePercentage(percentage);
        if (textEl.current) textEl.current.textContent = text;

        statCircle.current?.classList.add("pop");
        textEl.current?.classList.add("fade");
      });
    });

    // Inicia con doctor por defecto
    animatePercentage(dataMap.doctor.percentage);

    // Limpieza
    return () => {
      clearInterval(currentAnimation);
    };
  }, []);

  useEffect(() => {
    // Toggle de preguntas frecuentes
    const preguntas = document.querySelectorAll(".faq-question");
    preguntas.forEach((pregunta) => {
      pregunta.addEventListener("click", () => {
        const item = pregunta.parentElement;
        item.classList.toggle("open");
      });
    });
  }, []);

  const navigate = useNavigate();

  return (
    <>
      {/* Header */}
      <header>
        <nav className="navbar">
          <div className="logo">
            <img src="/assets/logo.png" className="logo-img" alt="logo" />
          </div>
          <div className="nav-links">
            <a href="/vista-doctores">Doctores</a>
            <a href="/especialidades">Especialidades</a>
            <button className="login-button" onClick={() => navigate("/inicio")}>
              Iniciar Sesión
            </button>
          </div>
        </nav>
      </header>

      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/inicio">Inicio</Link> &gt;
      </nav>

      <main>
        {/* Proceso de reserva */}
        <section className="hero">
          <h1>Reserva una cita en línea con los mejores</h1>
          <p>La ruta de acción para generar una consulta es la siguiente:</p>
          <div className="steps-container">
            {[
              ["🔍", "1", "¿Qué estás buscando?"],
              ["📚", "2", "Seleccionar especialidad"],
              ["👨‍⚕️", "3", "Seleccionar un doctor"],
              ["🩺", "4", "Selecciona el mejor horario"],
            ].map(([icon, num, title], i) => (
              <div className="step" key={i}>
                <div className="step-icon">{icon}</div>
                <div className="step-number">{num}</div>
                <div className="step-title">{title}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Tabs y stats */}
        <div className="tabs">
          <button className="tab-btn" data-type="doctor">Doctores</button>
          <button className="tab-btn" data-type="center">Horarios</button>
          <button className="tab-btn" data-type="specialty">Especialidades</button>
        </div>

        <section className="stats" id="stats">
          <div className="stat-circle" ref={statCircle}>
            <span ref={percentageEl}>0%</span>
          </div>
          <p className="stats-text" ref={textEl}>Escoge un dato</p>
        </section>

        {/* Contactar tras agendar */}
        <section className="contact-section">
          <h2>¿Cómo Contactar Tras Agendar?</h2>
          {[
            ["📧 Correo Electrónico", "Recibirás un correo con los datos del médico y enlace de contacto."],
            ["📞 Llamada Telefónica", "Tu centro de salud puede llamarte para confirmar o dar indicaciones."],
            ["💬 WhatsApp", "Algunos médicos prefieren confirmar por mensajería directa."],
          ].map(([title, text], i) => (
            <div className="contact-step" key={i}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </section>

        {/* Preguntas frecuentes */}
        <section className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          {[
            ["¿Cómo sé si mi cita fue confirmada?", "Recibirás un correo y/o notificación por WhatsApp con todos los detalles. También puedes verificar en tu perfil."],
            ["¿Puedo cancelar o cambiar una cita?", "Sí, desde tu cuenta puedes modificar tus citas con al menos 24 horas de anticipación."],
            ["¿Qué pasa si no tengo seguro médico?", "Puedes agendar consulta sin problema, solo selecciona 'sin seguro' durante el proceso."],
          ].map(([q, a], i) => (
            <div className="faq-item" key={i}>
              <div className="faq-question">
                <span>{q}</span>
                <span className="faq-icon">➕</span>
              </div>
              <div className="faq-answer">{a}</div>
            </div>
          ))}
        </section>

        {/* Quiénes somos */}
        <section className="quienes-somos">
          <div className="contenido">
            <div className="texto">
              <h2>¿Quiénes somos?</h2>
              <p>
                Somos una plataforma dedicada a conectar a pacientes con profesionales de la salud de manera rápida y eficiente. Nuestro objetivo es facilitar el acceso a atención médica de calidad desde la comodidad de tu hogar.
              </p>
            </div>
            <div className="imagen">
              <img src="/assets/faq.png" alt="Nuestro equipo" />
            </div>
          </div>
        </section>

        {/* Contacto final */}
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
      </main>
    </>
  );
}
