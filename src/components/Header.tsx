import { Link, useLocation } from "react-router";
import { useTheme } from "../hooks/useTheme";

interface NavLink {
  label: string;
  path: string;
  matchPaths?: string[];
}

export default function Header() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks: NavLink[] = [
    { label: "Accueil", path: "/" },
    { label: "Films", path: "/films", matchPaths: ["/films", "/films/"] },
    { label: "Personnages", path: "/characters", matchPaths: ["/characters", "/characters/"] },
    { label: "Planètes", path: "/planets", matchPaths: ["/planets", "/planets/"] },
  ];

  const isActive = (navLink: NavLink) => {
    if (navLink.matchPaths) {
      return (
        navLink.matchPaths.some((path) => location.pathname.startsWith(path)) ||
        location.pathname === navLink.path
      );
    }
    return location.pathname === navLink.path;
  };

  return (
    <header className="window" style={{ margin: "8px", marginBottom: "16px" }}>
      <div className="title-bar">
        <div className="title-bar-content" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="title-bar-text">⭐ STAR WARS EXPLORER ⭐</span>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px" }}>
            <span>Thème: <strong>{theme === "dark" ? "🌙 Sombre" : "☀️ Clair"}</strong></span>
            <button
              onClick={toggleTheme}
              className="btn"
              style={{
                padding: "2px 8px",
                fontSize: "12px",
              }}
              title={`Basculer vers le thème ${theme === "dark" ? "clair" : "sombre"}`}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </div>
      <div className="window-body" style={{ padding: "8px" }}>
        <nav>
          <div className="field-row">
            {navLinks.map((navLink) => (
              <Link
                key={navLink.path}
                to={navLink.path}
                className={`btn ${isActive(navLink) ? "active" : ""}`}
                style={{
                  marginRight: "4px",
                  fontWeight: isActive(navLink) ? "bold" : "normal",
                  textDecoration: "none",
                }}
              >
                {navLink.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}