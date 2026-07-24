import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  function login() {
    localStorage.setItem("user", name || "Chris");
    navigate("/dashboard");
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#EEF2FF",
      }}
    >
      <div
        style={{
          background: "white",
          padding: 40,
          borderRadius: 20,
          width: 350,
          boxShadow: "0 10px 25px rgba(0,0,0,.15)",
        }}
      >
        <h1 style={{ fontSize: 38, marginBottom: 10 }}>
          My Head Hurts
        </h1>

        <p style={{ marginTop: 10, marginBottom: 20 }}>
          Track your mental wellness every day.
        </p>

        <p style={{ marginBottom: 20 }}>
          Your Mental Health Companion
        </p>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{
            width: "100%",
            padding: 12,
            marginBottom: 20,
            borderRadius: 10,
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: 14,
            border: "none",
            borderRadius: 10,
            background: "#4F46E5",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}