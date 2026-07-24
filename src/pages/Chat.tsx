import Navbar from "../components/Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: `Hello 👋

I'm your AI Wellness Assistant.

How are you feeling today?

Remember:
• Take deep breaths
• Stay hydrated
• Be kind to yourself ❤️`,
    },
  ]);

  const [input, setInput] = useState("");

  function send() {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "You", text: input },
      {
        sender: "AI",
        text:
          "Thank you for sharing. Remember that healing takes time. Take one small step today—you are stronger than you think. ❤️",
      },
    ]);

    setInput("");
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#EEF2FF,#F9FAFB)",
          padding: 40,
        }}
      >
        <Link to="/dashboard">← Dashboard</Link>

        <h1 style={{ marginTop: 20 }}>🤖 AI Wellness Assistant</h1>

        <div
          style={{
            marginTop: 20,
            height: 420,
            overflowY: "auto",
            background: "white",
            borderRadius: 20,
            padding: 20,
            boxShadow: "0 10px 20px rgba(0,0,0,.08)",
          }}
        >
          {messages.map((m, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <strong>{m.sender}</strong>
              <p style={{ whiteSpace: "pre-line", marginTop: 6 }}>
                {m.text}
              </p>
            </div>
          ))}
        </div>

        <input
          placeholder="Type how you're feeling..."
          style={{
            width: "100%",
            padding: 14,
            marginTop: 20,
            borderRadius: 12,
            border: "1px solid #ddd",
          }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={send}
          style={{
            marginTop: 15,
            padding: "14px 28px",
            background: "#4F46E5",
            color: "white",
            border: "none",
            borderRadius: 12,
            fontWeight: "bold",
          }}
        >
          Send
        </button>
      </div>
    </>
  );
}