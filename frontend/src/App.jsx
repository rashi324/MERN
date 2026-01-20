import { useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi 👋 Welcome to Rashi Chat!", sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { id: Date.now(), text: input, sender: "user" },
    ]);
    setInput("");
  };

  return (
    <div className="chat-app">
      {/* Header */}
      <header className="chat-header">
        <h2>💬 Rashi Chat</h2>
        <span className="status">Online</span>
      </header>

      {/* Messages */}
      <div className="chat-body">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.sender === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="chat-footer">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}

export default App;
