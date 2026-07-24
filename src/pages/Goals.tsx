import Navbar from "../components/Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Goals() {
  const [goals, setGoals] = useState<string[]>(
    JSON.parse(localStorage.getItem("goals") || "[]")
  );

  const [goal, setGoal] = useState("");

  function addGoal() {
    if (!goal.trim()) return;

    const updated = [...goals, goal];
    setGoals(updated);
    localStorage.setItem("goals", JSON.stringify(updated));
    setGoal("");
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

        <h1 style={{ marginTop: 20 }}>🎯 Goals</h1>

        <p style={{ color: "#666", marginBottom: 20 }}>
          Set small wellness goals and track your progress.
        </p>

        <input
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Enter a new goal..."
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 12,
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={addGoal}
          style={{
            marginTop: 20,
            padding: "14px 24px",
            background: "#4F46E5",
            color: "white",
            border: "none",
            borderRadius: 12,
            fontWeight: "bold",
          }}
        >
          Add Goal
        </button>

        <div
          style={{
            marginTop: 30,
            background: "white",
            borderRadius: 20,
            padding: 20,
            boxShadow: "0 10px 20px rgba(0,0,0,.08)",
          }}
        >
          <h2>Your Goals</h2>

          {goals.length === 0 ? (
            <p>No goals yet. Add your first wellness goal above.</p>
          ) : (
            <ul style={{ marginTop: 15 }}>
              {goals.map((g, i) => (
                <li key={i} style={{ marginBottom: 10 }}>
                  ✅ {g}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}