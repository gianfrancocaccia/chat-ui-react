import { useState } from "react";
import { useChat } from "../context/ChatContext";
import { useNavigate } from "react-router-dom";

export default function Messages() {
  const { selectedContact, contacts, setContacts, setIsLoggedIn } = useChat();
  const [input, setInput] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const navigate = useNavigate();

  if (!selectedContact) return <p>Selecciona un contacto para ver el chat</p>;

  const handleSend = () => {
    if (!input.trim()) return;
    setContacts((prevContacts) =>
      prevContacts.map((c) =>
        c.id === selectedContact.id
          ? {
            ...c,
            mensajes: [
              ...c.mensajes,
              { id: c.mensajes.length + 1, text: input, mine: true },
            ],
          }
          : c
      )
    );
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  const toggleStatus = () => {
    setContacts((prev) =>
      prev.map((c) =>
        c.id === selectedContact.id
          ? {
            ...c,
            status: c.status === "Online" ? "Offline" : "Online",
          }
          : c
      )
    );
  };

  const clearChat = () => {
    setContacts((prev) =>
      prev.map((c) =>
        c.id === selectedContact.id ? { ...c, mensajes: [] } : c
      )
    );
    setShowSettings(false);
  };

  const handleHelpClick = () => {
    navigate("/help");
  };

  return (
    <div className="chat-area">
      <div className="chat-header">
        <div className="chat-header-info">
          <img
            src={selectedContact.img}
            alt={selectedContact.nombre}
            width="40"
            height="40"
          />
          <div>
            <p>{selectedContact.nombre}</p>
            <small>{selectedContact.status}</small>
          </div>
        </div>
        <div className="chat-buttons">
          <button
            onClick={() => {
              setIsLoggedIn(false);
              localStorage.removeItem("isLoggedIn");
              window.location.href = "/login";
            }}
          >
            Cerrar sesion
          </button>
          <button>📸</button>
          <button onClick={() => setShowSettings(true)}>⚙️</button>
          <button onClick={handleHelpClick}>❓</button>
        </div>
      </div>

      <div className="chat-messages">
        {selectedContact.mensajes.map((msg) => (
          <div
            key={msg.id}
            className={msg.mine ? "chat-bubble sent" : "chat-bubble receive"}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={handleSend}>Enviar</button>
      </div>

      {showSettings && (
        <div className="popup-overlay" onClick={() => setShowSettings(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h3>Configuración</h3>

            <button onClick={toggleStatus}>
              Cambiar estado a{" "}
              {selectedContact.status === "Online" ? "Offline" : "Online"}
            </button>

            <button onClick={clearChat} className="danger">
              Vaciar chat
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


