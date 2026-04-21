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
    <header
      className="bg-black dark:bg-black border-b-4 border-yellow-400 dark:border-yellow-500 shadow-lg"
      style={{ boxShadow: "0 0 30px rgba(255, 215, 0, 0.2)" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1
          className="text-4xl font-black text-yellow-400 dark:text-yellow-300 mb-4 tracking-wider"
          style={{ textShadow: "2px 2px 8px rgba(0, 0, 0, 0.8)" }}
        >
          ⭐ STAR WARS EXPLORER ⭐
        </h1>
        <nav>
          <ul className="flex flex-wrap gap-4 md:gap-8">
            {navLinks.map((navLink) => (
              <li key={navLink.path}>
                <Link
                  to={navLink.path}
                  className={`inline-block px-2 py-2 font-semibold uppercase tracking-wider transition-all duration-200 border-b-4 ${
                    isActive(navLink)
                      ? "text-yellow-100 border-yellow-300 drop-shadow-lg"
                      : "text-yellow-300 dark:text-yellow-200 border-transparent hover:text-yellow-100 hover:drop-shadow-lg"
                  }`}
                >
                  {navLink.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}