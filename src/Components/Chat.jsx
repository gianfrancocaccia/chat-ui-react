import Sidebar from "./Sidebar";
import Messages from "./Messages";
import { useChat } from "../context/ChatContext";

export default function Chat() {
  const { isLoggedIn } = useChat();

  if (!isLoggedIn) return null;

  return (
    <div className="chat-wrapper">
      <Sidebar />
      <Messages />
    </div>
  );
}


