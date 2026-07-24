import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { FaSmile, FaBook, FaChartBar, FaCog, FaWind } from "react-icons/fa";

export default function Dashboard() {
  const username = localStorage.getItem("user") || "Guest";

  const cardStyle: React.CSSProperties = {
    background: "white",
    borderRadius: 24,
    padding: 20,
    boxShadow: "0 20px 45px rgba(0,0,0,.12)",
    textDecoration: "none",
    color: "#111827",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    fontWeight: "bold",
    minHeight: 150,
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#EEF2FF,#F9FAFB)",
          padding: 30,
        }}
      >
        <h1>Welcome back, {username} 👋</h1>
        <p>How are you feeling today?</p>

        {/* Profile Card */}
        <div
          style={{
            background: "white",
            padding: 20,
            borderRadius: 20,
            marginTop: 20,
            marginBottom: 30,
            boxShadow: "0 10px 20px rgba(0,0,0,.1)",
          }}
        >
          <h2>{username}</h2>

          <p>🌱 Wellness Journey</p>
          <p>🔥 7 Day Streak</p>
          <p>
            😊 Current Mood: {localStorage.getItem("mood") || "Not logged"}
          </p>
        </div>

        {/* Navigation Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: 20,
          }}
        >
          <Link to="/mood" style={cardStyle}>
            <FaSmile size={40} color="#4F46E5" />
            Mood Tracker
          </Link>

          <Link to="/journal" style={cardStyle}>
            <FaBook size={40} color="#10B981" />
            Journal
          </Link>

          <Link to="/analytics" style={cardStyle}>
            <FaChartBar size={40} color="#F59E0B" />
            Analytics
          </Link>

          <Link to="/goals" style={cardStyle}>
            🎯
            <span>Goals</span>
          </Link>

          <Link to="/notifications" style={cardStyle}>
            🔔
            <span>Notifications</span>
          </Link>

          <Link to="/chat" style={cardStyle}>
            💬
            <span>AI Chat</span>
          </Link>

          <Link to="/settings" style={cardStyle}>
            <FaCog size={40} color="#EF4444" />
            Settings
          </Link>

          <Link to="/breathing" style={cardStyle}>
            <FaWind size={40} color="#3B82F6" />
            Breathing Exercise
          </Link>
        </div>

        {/* Motivation Card */}
        <div
          style={{
            marginTop: 40,
            background: "white",
            borderRadius: 20,
            padding: 25,
            boxShadow: "0 10px 20px rgba(0,0,0,.08)",
          }}
        >
          <h2>Today's Motivation ❤️</h2>

          <p style={{ fontSize: 18 }}>
            "Healing is not linear. Every small step counts."
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          style={{
            marginTop: 30,
            padding: "14px 24px",
            background: "#EF4444",
            color: "white",
            border: "none",
            borderRadius: 12,
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </>
  );
}
