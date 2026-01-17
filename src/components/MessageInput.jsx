import { useState } from "react";
import { createMessage } from "../api/messagesApi";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const sendMessage = async () => {
    if (!text.trim()) return;

    const message = {
      text,
      uid: localStorage.getItem("uid"),
      name: localStorage.getItem("name"),
      avatar: localStorage.getItem("avatar"),
      createdAt: new Date().toISOString()
    };

    await createMessage(message);
    setText("");
    onSend();
  };

  return (
    <div className="input-group">
      <input
        className="form-control"
        placeholder="Введите сообщение..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button className="btn btn-primary" onClick={sendMessage}>
        Отправить
      </button>
    </div>
  );
}
