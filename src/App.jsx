import { ChatProvider } from "./context/ChatContext";
import AppRouter from "./Router/RouterApp";

export default function App() {
  return (
    <ChatProvider>
      <AppRouter />
    </ChatProvider>
  );
}







