import React from "react";
import { Link } from "react-router-dom";
import { chats } from "../data";   
import "./ChatList.css";

const ChatList = () => {
  return (
    <div className="chatlist-container">
      <h2 className="title"> Chat List</h2>
      <div className="chat-cards">
        {chats.map((chat) => (
          <Link to={`/chat/${chat.id}`} key={chat.id} className="chat-card">
            <div className="chat-name">{chat.name}</div>
            <div className="chat-message">{chat.lastMessage}</div>
            <div className="chat-time">{chat.time}</div>
          </Link>
        ))}
      </div>
      <Link to="/new-chat" className="new-chat-btn">
        Start New Chat
      </Link>
    </div>
  );
};

export default ChatList;
