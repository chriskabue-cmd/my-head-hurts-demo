import { useState } from "react";

export default function AuthScreen() {
  const [name, setName] = useState("");

  function login() {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("username", name || "Chris");
    window.location.reload();
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f7fb",
      }}
    >
      <div
        style={{
          background: "white",
          padding: 30,
          borderRadius: 20,
          width: 350,
          boxShadow: "0 10px 30px rgba(0,0,0,.1)",
        }}
      >
        <h1>My Head Hurts</h1>
        <p>Mental Health Companion</p>

        <input
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            marginTop: 20,
            marginBottom: 20,
          }}
        />

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 10,
            border: "none",
            background: "#4f46e5",
            color: "white",
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}