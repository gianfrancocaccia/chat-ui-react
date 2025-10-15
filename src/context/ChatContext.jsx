import { createContext, useContext, useState, useEffect } from "react";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      nombre: "Aiden Sanchez",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s",
      mensajes: [{ id: 1, text: "Hola todo bien????", mine: false }]
    },
    {
      id: 2,
      nombre: "Vicent Porter",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s",
      mensajes: [{ id: 1, text: "Listo para entregar?", mine: false }]
    },
    {
      id: 3,
      nombre: "Mike Thomas",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s",
      mensajes: [{ id: 1, text: "Che viste la clase de hoy?", mine: false }]
    },
    {
      id: 4,
      nombre: "Christian Kelly",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s",
      mensajes: [{ id: 1, text: "Estoy trabajando en el proyecto...", mine: false }]
    }
  ]);


  useEffect(() => {
    setContacts(prev =>
      prev.map(c => ({ ...c, status: Math.random() > 0.5 ? "online" : "offline" }))
    );
  }, []);

  const [selectedContactId, setSelectedContactId] = useState(null);
  const [username, setUsername] = useState("");



  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn ? "true" : "false");
  }, [isLoggedIn]);



  const selectedContact = contacts.find(c => c.id === selectedContactId) || null;

  return (
    <ChatContext.Provider value={{
      contacts,
      setContacts,
      selectedContact,
      selectedContactId,
      setSelectedContactId,
      isLoggedIn,
      setIsLoggedIn,
      username,
      setUsername
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);

