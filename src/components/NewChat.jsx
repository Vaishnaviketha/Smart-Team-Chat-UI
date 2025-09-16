import React, { useState } from "react";
import { Link } from "react-router-dom";

const NewChat = () => {
  const [participant, setParticipant] = useState("");
  const [icebreaker, setIcebreaker] = useState("");

  const generateIcebreaker = () => {
    setIcebreaker("Hey! How’s your day going?");
  };

  return (
    <div className="container">
      <h2>Start New Chat</h2>
      <input
        type="text"
        placeholder="Enter participant name"
        value={participant}
        onChange={(e) => setParticipant(e.target.value)}
      />
      <button className="btn" onClick={generateIcebreaker}>
        Generate Icebreaker
      </button>
      {icebreaker && <p className="placeholder">{icebreaker}</p>}

      <Link to="/">
        <button className="btn back">Back to Chat List</button>
      </Link>
    </div>
  );
};

export default NewChat;
