import { Link, useLocation } from "react-router";

interface NavLink {
  label: string;
  path: string;
  matchPaths?: string[];
}

export default function Header() {
  const location = useLocation();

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
        <div className="title-bar-content">
          <span className="title-bar-text">⭐ STAR WARS EXPLORER ⭐</span>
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