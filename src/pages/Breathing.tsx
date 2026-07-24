import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { FaWind } from "react-icons/fa";

export default function Breathing() {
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

        <h1 style={{ marginTop: 20 }}>🫁 Breathing Exercise</h1>

        <div
          style={{
            background: "white",
            marginTop: 30,
            padding: 30,
            borderRadius: 20,
            textAlign: "center",
            boxShadow: "0 10px 20px rgba(0,0,0,.08)",
          }}
        >
          <FaWind size={70} color="#3B82F6" />

          <h2 style={{ marginTop: 20 }}>Box Breathing</h2>

          <p style={{ marginTop: 20 }}>
            Relax your shoulders and follow this simple exercise.
          </p>

          <div
            style={{
              marginTop: 30,
              fontSize: 22,
              lineHeight: 2,
            }}
          >
            <p>🌬️ Inhale for <strong>4 seconds</strong></p>

            <p>⏸ Hold for <strong>4 seconds</strong></p>

            <p>💨 Exhale for <strong>4 seconds</strong></p>

            <p>⏸ Hold for <strong>4 seconds</strong></p>
          </div>

          <button
            style={{
              marginTop: 30,
              padding: "14px 30px",
              border: "none",
              borderRadius: 12,
              background: "#4F46E5",
              color: "white",
              fontSize: 16,
              fontWeight: "bold",
            }}
          >
            Start Exercise
          </button>
        </div>
      </div>
    </>
  );
}