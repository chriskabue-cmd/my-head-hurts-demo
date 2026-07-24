import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const box: React.CSSProperties = {
  background: "white",
  padding: 20,
  borderRadius: 20,
  flex: 1,
  boxShadow: "0 10px 20px rgba(0,0,0,.08)",
};

const data = [
  { day: "Mon", mood: 3 },
  { day: "Tue", mood: 4 },
  { day: "Wed", mood: 2 },
  { day: "Thu", mood: 5 },
  { day: "Fri", mood: 4 },
  { day: "Sat", mood: 5 },
  { day: "Sun", mood: 4 },
];

export default function Analytics() {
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

        <h1 style={{ marginTop: 20 }}>Analytics</h1>

        <p
          style={{
            marginTop: 10,
            color: "#555",
          }}
        >
          Track your mood and journal entries over time to gain insights into
          your mental wellness.
        </p>

        <div
          style={{
            marginTop: 30,
            height: 350,
            background: "white",
            padding: 20,
            borderRadius: 20,
            boxShadow: "0 10px 20px rgba(0,0,0,.08)",
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="mood"
                stroke="#4F46E5"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            marginTop: 30,
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <div style={box}>
            <p>😊 Average Mood</p>
            <h2>4.2 / 5</h2>
          </div>

          <div style={box}>
            <p>📖 Journal Entries</p>
            <h2>18</h2>
          </div>

          <div style={box}>
            <p>🔥 Current Streak</p>
            <h2>7 Days</h2>
          </div>
        </div>
      </div>
    </>
  );
}