import { useState } from "react";
import { useChat } from "../context/ChatContext";

export default function Sidebar() {
  const { contacts, setSelectedContactId, selectedContact } = useChat();
  const [search, setSearch] = useState("");

  const filtered = contacts.filter(c =>
    c.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="sidebar">
      <input
        type="text"
        placeholder="Buscar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.length === 0 && <p>No se encontro contacto</p>}
      {filtered.map(contact => (
        <div
          key={contact.id}
          onClick={() => setSelectedContactId(contact.id)}
          className={selectedContact?.id === contact.id ? "contact selected" : "contact"}
        >
          <img src={contact.img} alt={contact.nombre} width="40" height="40" />
          <div>
            <p>{contact.nombre}</p>
            <small>{contact.status}</small>
          </div>
        </div>
      ))}
    </div>
  );
}




