import type { PageType } from "../hooks/useRouter";

interface HeaderProps {
  onNavigate: (page: PageType, detail?: string) => void;
  currentPage: PageType;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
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
              <button
                onClick={() => onNavigate("home")}
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  currentPage === "home" ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Accueil
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("films")}
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  currentPage === "films" ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Films
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("characters")}
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  currentPage === "characters" ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Personnages
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate("planets")}
                className={`text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg ${
                  currentPage === "planets" ? "text-yellow-100 drop-shadow-lg" : ""
                }`}
              >
                Planètes
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}