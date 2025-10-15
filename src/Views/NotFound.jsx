import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  const goToChat = () => {
    navigate("/chat");
  };

  return (
    <div className="notfound-page">
      <div className="notfound-box">
        <h1>Ops, pagina no encontrada</h1>
        <p>No pudimos encontrar la pagina a donde te dirigias</p>

        <button onClick={goToChat}>Ir al chat</button>
      </div>
    </div>
  );
}
