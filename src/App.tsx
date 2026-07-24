import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Mood from "./pages/Mood";
import Journal from "./pages/Journal";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Chat from "./pages/Chat";
import Goals from "./pages/Goals";
import Notifications from "./pages/Notifications";
import Breathing from "./pages/Breathing";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/mood" element={<Mood />} />
      <Route path="/journal" element={<Journal />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/goals" element={<Goals />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/breathing" element={<Breathing />} />
    </Routes>
  );
}