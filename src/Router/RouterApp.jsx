import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Chat from "../Components/Chat";
import Login from "../Views/Login";
import Help from "../Views/Help";
import NotFound from "../Views/NotFound";
import ProtectedRoute from "../Components/ProtectedRoute";

export default function RouterApp() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/chat" element={<Chat />} />
        </Route>

        <Route path="/help" element={<Help />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

    </Router>
  );
}


