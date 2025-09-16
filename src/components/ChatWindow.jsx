import React from "react";
import { useParams, Link } from "react-router-dom";
import { messages, chats } from "../data";   // ✅ fixed

const ChatWindow = () => {
  const { id } = useParams();   // get chat id from URL
  const chatMessages = messages[id] || [];
  const chat = chats.find((c) => c.id.toString() === id);

  return (
    <div className="chat-window">
      <h2>{chat ? chat.name : "Chat Window"}</h2>
      <div className="messages">
        {chatMessages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "You" ? "sent" : "received"}`}
          >
            <strong>{msg.sender}: </strong>
            <span>{msg.text}</span>
          </div>
        ))}
      </div>
      <button>Summarize Thread</button>
      <button>Smart Reply Suggestion</button>

      <Link to="/">
        <button className="btn back">⬅ Back</button>
      </Link>
    </div>
  );
};

export default ChatWindow;
