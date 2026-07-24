import Navbar from "../components/Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";

const moods = ["😄", "😊", "😐", "😔", "😭"];

export default function Mood() {
  const [selected, setSelected] = useState(
    localStorage.getItem("mood") || ""
  );

  function saveMood(mood: string) {
    setSelected(mood);
    localStorage.setItem("mood", mood);
    alert("Mood Saved!");
  }

  return (
    <div style={{ padding: 40 }}>
      <Link to="/dashboard">← Dashboard</Link>

      <h1>Mood Tracker</h1>

      <p>Select today's mood</p>

      <div
        style={{
          display: "flex",
          gap: 20,
          fontSize: 50,
          marginTop: 30,
        }}
      >
        {moods.map((mood) => (
          <button
            key={mood}
            onClick={() => saveMood(mood)}
            style={{
              fontSize: 50,
              background: selected === mood ? "#E0E7FF" : "white",
              borderRadius: 20,
              border: "2px solid #ddd",
              cursor: "pointer",
              padding: 10,
            }}
          >
            {mood}
          </button>
        ))}
      </div>

      <h2 style={{ marginTop: 40 }}>
        Current Mood: {selected || "None"}
      </h2>
    </div>
  );
}
<p
style={{
marginTop:20,
fontSize:20
}}
>
Keep tracking your emotions to understand yourself better.
</p>