import { Link, useLocation } from "react-router";

export default function Header() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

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
            <li>
              <Link
                to="/"
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  isActive("/") ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Accueil
              </Link>
            </li>
            <li>
              <Link
                to="/films"
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  isActive("/films") || location.pathname.startsWith("/films/") ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Films
              </Link>
            </li>
            <li>
              <Link
                to="/characters"
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  isActive("/characters") || location.pathname.startsWith("/characters/") ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Personnages
              </Link>
            </li>
            <li>
              <Link
                to="/planets"
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  isActive("/planets") || location.pathname.startsWith("/planets/") ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Planètes
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}