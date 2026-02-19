import React, { useMemo, useState } from "react";
import "./Customize.css";

const starterMessage = {
  role: "bot",
  text: "Hello! I am Haveeque AI. Tell me your interior/exterior needs and I will suggest a design direction.",
};

const getBotReply = (input) => {
  const text = input.toLowerCase();

  if (text.includes("modern")) {
    return "Great choice. Try a modern theme with neutral colors, hidden lighting, and clean geometry for both interior and facade.";
  }
  if (text.includes("luxury")) {
    return "For a luxury feel, use layered lighting, premium textures, marble accents, and bold entrance elevation.";
  }
  if (text.includes("small") || text.includes("compact")) {
    return "For compact homes, use multifunction furniture, bright wall colors, and open-layout planning to maximize space.";
  }

  return "Nice idea. Share room type, style preference, and budget range, and I will suggest a better interior/exterior plan.";
};

const Customize = () => {
  const [messages, setMessages] = useState([starterMessage]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = getBotReply(trimmed);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <>
      <section className="banner">
        <h1>Customize Your Dream Home</h1>
        <p>Powered by Haveeque AI - your personal interior and exterior assistant</p>
      </section>

      <section className="chat-container">
        <div className="chat-header">
          <h2>Haveeque AI Assistant</h2>
        </div>

        <div className="chat-box">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={message.role === "bot" ? "bot-msg" : "user-msg"}>
              {message.text}
            </div>
          ))}
        </div>

        <div className={`typing ${isTyping ? "show" : ""}`}>Haveeque AI is typing...</div>

        <div className="input-area">
          <button type="button" className="mic-btn" aria-label="Voice input">
            Mic
          </button>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            aria-label="Type your message"
          />
          <button type="button" onClick={sendMessage} disabled={!canSend} aria-label="Send message">
            Send
          </button>
        </div>
      </section>
    </>
  );
};

export default Customize;
