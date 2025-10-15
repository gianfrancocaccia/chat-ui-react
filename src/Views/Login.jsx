import { useEffect, useState } from "react";
import { useChat } from "../context/ChatContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { isLoggedIn, setIsLoggedIn } = useChat();
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (isLoggedIn) navigate("/chat", { replace: true });
  }, [isLoggedIn, navigate]);

  const handleLogin = () => {
    if (user === "admin" && password === "1234") {
      setIsLoggedIn(true);
      localStorage.setItem("isLoggedIn", "true");
      setMessage("Inicio de sesión correcto");

      setTimeout(() => navigate("/chat", { replace: true }), 2000);
    } else {
      setMessage("Usuario o contraseña incorrectos");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <img src="./public/logo.png" alt="Logo" />
        <h2>Clon de WhatsApp</h2>
      </div>

      <div className="login-box">
        <input
          type="text"
          placeholder="Usuario"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <button onClick={handleLogin}>Ingresar</button>

        {message && <p className="login-message">{message}</p>}

        <div className="login-footer">
          <Link to="/help" className="help-footer">Help</Link>
          <Link to="/services" className="services-footer">Services</Link>
        </div>
      </div>
    </div>
  );
}

