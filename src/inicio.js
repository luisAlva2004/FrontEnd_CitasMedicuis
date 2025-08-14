// src/pages/Inicio.jsx
import React from "react";
import "../styles/Inicio.css";

import Header from "../components/Header";
import Breadcrumb from "../components/Breadcrumb";
import LoginPanel from "../components/LoginPanel";
import Benefits from "../components/Benefits";
import ContactSection from "../components/ContactSection";
import FAQ from "../components/FAQ";
import QuienesSomos from "../components/QuienesSomos";
import Contacto from "../components/Contacto";
import Tabs from "../components/Tabs";

export default function Inicio() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumb />
        <LoginPanel />
        <Benefits />
        <ContactSection />
        <FAQ />
        <QuienesSomos />
        <Contacto />
        <Tabs />
      </main>
    </>
  );
}
