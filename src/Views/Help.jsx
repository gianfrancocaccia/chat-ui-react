import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Help() {
  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  const [openSection, setOpenSection] = useState({
    funcionamiento: false,
    tecnologias: false,
    mejoras: false,
  });

  const toggleSection = (section) => {
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="help-page">
      <div className="help-document">
        <button className="back-button" onClick={handleBack}>←</button>

        <div className="help-layout">
          <div className="help-left">

            <div className="section">
              <h2 onClick={() => toggleSection("funcionamiento")} className="clickable">
                Funcionamiento general
              </h2>
              <ul className={`collapsible ${openSection.funcionamiento ? "open" : ""}`}>
                <li>Login con usuario y contraseña</li>
                <li>Sidebar con lista de contactos y busqueda</li>
                <li>Chat con mensajes enviados y recibidos diferenciados</li>
                <li>Boton de configuracion con opciones de estado y chat</li>
                <li>Logout y persistencia de sesion con localStorage</li>
              </ul>
            </div>

            <div className="section">
              <h2 onClick={() => toggleSection("tecnologias")} className="clickable">
                Tecnologias utilizadas
              </h2>
              <ul className={`collapsible ${openSection.tecnologias ? "open" : ""}`}>
                <li>React 18</li>
                <li>React Router DOM</li>
                <li>Hooks: useState, useEffect, useContext</li>
                <li>CSS puro</li>
              </ul>
            </div>


            <div className="section">
              <h2 onClick={() => toggleSection("mejoras")} className="clickable">
                Mejoras futuras
              </h2>
              <ul className={`collapsible ${openSection.mejoras ? "open" : ""}`}>
                <li>Agregar servicios reales en la seccion Services</li>
                <li>Temas de diseño claro/oscuro</li>
                <li>Chats grupales y multimedia</li>
              </ul>
            </div>

          </div>

          <div className="help-right">
            <img src="/logo.png" alt="logo" />
            <h1>Help</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
