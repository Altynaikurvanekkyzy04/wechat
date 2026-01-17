import { deleteMessage } from "../api/messagesApi";

export default function ChatMessage({ message, onDelete }) {
  const uid = localStorage.getItem("uid");
  const isOwn = uid === message.uid;

  const handleDelete = async () => {
    await deleteMessage(message.id);
    onDelete();
  };

  return (
    <div
  className={`d-flex mb-3 ${
    isOwn ? "justify-content-end" : "justify-content-start"
  }`}
>
  <div
    className={`p-3 shadow-sm ${
      isOwn
        ? "bg-primary text-white rounded-4 rounded-end"
        : "bg-white rounded-4 rounded-start"
    }`}
    style={{ maxWidth: "70%" }}
  >
    <div className="d-flex align-items-center mb-2">
      {!isOwn && (
        <img
          src={message.avatar}
          alt={message.name}
          width={32}
          height={32}
          className="rounded-circle me-2"
        />
      )}

      <span className="fw-semibold small">{message.name}</span>

      {isOwn && (
        <button
          className="btn btn-sm btn-link text-white ms-auto p-0"
          onClick={handleDelete}
          title="Удалить сообщение"
        >
          ✕
        </button>
      )}
    </div>

    <div className="mb-1" style={{ wordBreak: "break-word" }}>
      {message.text}
    </div>

    <div
      className={`text-end small ${
        isOwn ? "text-white-50" : "text-muted"
      }`}
    >
      {new Date(message.createdAt).toLocaleTimeString()}
    </div>
  </div>
</div>

  );
}
