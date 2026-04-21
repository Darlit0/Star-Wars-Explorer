export default function Header() {
  return (
    <header className="bg-black dark:bg-black border-b-4 border-yellow-400 dark:border-yellow-500 shadow-lg" style={{boxShadow: '0 0 30px rgba(255, 215, 0, 0.2)'}}>
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-4xl font-black text-yellow-400 dark:text-yellow-300 mb-4 tracking-wider" style={{textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8)'}}>
          ⭐ STAR WARS EXPLORER ⭐
        </h1>
        <nav>
          <ul className="flex flex-wrap gap-4 md:gap-8">
            <li>
              <a
                href="/"
                className="text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg"
              >
                Accueil
              </a>
            </li>
            <li>
              <a
                href="/films"
                className="text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg"
              >
                Films
              </a>
            </li>
            <li>
              <a
                href="/personnages"
                className="text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg"
              >
                Personnages
              </a>
            </li>
            <li>
              <a
                href="/planetes"
                className="text-yellow-300 dark:text-yellow-200 hover:text-yellow-100 font-semibold uppercase tracking-wider transition-all duration-200 hover:drop-shadow-lg"
              >
                Planètes
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}