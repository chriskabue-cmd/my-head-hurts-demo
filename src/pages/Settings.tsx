import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Settings() {
  const [dark, setDark] = useState(false);

  function logout() {
    localStorage.clear();
    window.location.href = "/";
  }

  return (
    <div style={{ padding: 40 }}>
      <Link to="/dashboard">← Dashboard</Link>

      <h1>Settings</h1>

      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 20,
          marginTop: 30,
        }}
      >
        <h3>Dark Mode</h3>

        <button
          onClick={() => setDark(!dark)}
          style={{
            padding: 12,
            marginTop: 10,
          }}
        >
          {dark ? "Disable" : "Enable"}
        </button>
      </div>

      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 20,
          marginTop: 20,
        }}
      >
        <h3>Account</h3>

        <button
          onClick={logout}
          style={{
            background: "crimson",
            color: "white",
            padding: 12,
            border: "none",
            borderRadius: 8,
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}