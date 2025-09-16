import React from "react";
import { Routes, Route } from "react-router-dom";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import NewChat from "./components/NewChat";

import "./App.css";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ChatList />} />
      <Route path="/chat/:id" element={<ChatWindow />} />
      <Route path="/new-chat" element={<NewChat />} />
    </Routes>
  );
};

export default App;
