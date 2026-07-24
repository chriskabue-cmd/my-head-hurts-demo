import Navbar from "../components/Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Journal() {
  const [text, setText] = useState(localStorage.getItem("journal") || "");

  function save() {
    localStorage.setItem("journal", text);
    alert("Journal Saved!");
  }

  return (
    <div style={{ padding: 40 }}>
      <Link to="/dashboard">← Dashboard</Link>

      <h1>Journal</h1>

      <textarea
        rows={12}
        style={{ width: "100%", marginTop: 20 }}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={save}
        style={{
          marginTop: 20,
          padding: "12px 24px",
        }}
      >
        Save Entry
      </button>
    </div>
  );
}
<p
style={{
marginTop:15,
color:"#666"
}}
>
Express your thoughts freely.
Only you can see this journal.
</p>