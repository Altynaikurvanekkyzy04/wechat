import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ChatMessage from "../components/ChatMessage";
import MessageInput from "../components/MessageInput";
import { getMessages } from "../api/messagesApi";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    setLoading(true);
    const data = await getMessages();
    setMessages(data);
    setLoading(false);
  };

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-3">
        <div
          className="border rounded p-3 mb-3 bg-light"
          style={{ height: "60vh", overflowY: "auto" }}
        >
          {loading && <p className="text-center">Загрузка...</p>}

          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              onDelete={loadMessages}
            />
          ))}
        </div>

        <MessageInput onSend={loadMessages} />
      </div>
    </>
  );
}
