import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const links = [
    { path: "/dashboard", label: "Home" },
    { path: "/mood", label: "Mood" },
    { path: "/journal", label: "Journal" },
    { path: "/analytics", label: "Analytics" },
    { path: "/chat", label: "AI" },
    { path: "/settings", label: "Settings" },
  ];

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-around",
        padding: "16px",
        background: "#4F46E5",
        color: "white",
        position: "sticky",
        top: 0,
      }}
    >
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          style={{
            color: pathname === link.path ? "#FACC15" : "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}