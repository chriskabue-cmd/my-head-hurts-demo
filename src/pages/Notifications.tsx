import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Notifications() {
  const notifications = [
    "😊 Don't forget to log today's mood.",
    "📖 Write in your journal today.",
    "💧 Drink enough water.",
    "🧘 Take a 5-minute breathing break.",
  ];

  return (
    <div style={{ padding: 40 }}>
      <Link to="/dashboard">← Dashboard</Link>

      <h1>Notifications</h1>

      {notifications.map((n, i) => (
        <div
          key={i}
          style={{
            background: "white",
            padding: 20,
            borderRadius: 15,
            marginTop: 20,
          }}
        >
          {n}
        </div>
      ))}
    </div>
  );
}