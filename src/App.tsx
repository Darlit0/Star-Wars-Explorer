import { useState, useEffect } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Films from "./pages/Films";
import Characters from "./pages/Characters";
import Planets from "./pages/Planets";

type PageType = "home" | "films" | "characters" | "planets";

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  useEffect(() => {
    // Écouter les changements d'URL
    const handlePopState = () => {
      updatePageFromUrl();
    };

    window.addEventListener("popstate", handlePopState);

    // Déterminer la page initiale
    updatePageFromUrl();

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const updatePageFromUrl = () => {
    const path = window.location.pathname;

    if (path === "/" || path === "/accueil") {
      setCurrentPage("home");
    } else if (path.startsWith("/films")) {
      setCurrentPage("films");
    } else if (path.startsWith("/personnages")) {
      setCurrentPage("characters");
    } else if (path.startsWith("/planetes")) {
      setCurrentPage("planets");
    }
  };

  const handleNavigation = (path: string, page: PageType) => {
    window.history.pushState(null, "", path);
    setCurrentPage(page);
  };

  // Intercepter les clics sur les liens de navigation
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href || href.startsWith("http")) return;

      // Vérifier si c'est un lien de navigation principal
      if (
        href === "/" ||
        href === "/films" ||
        href === "/personnages" ||
        href === "/planetes"
      ) {
        e.preventDefault();

        if (href === "/") {
          handleNavigation("/", "home");
        } else if (href === "/films") {
          handleNavigation("/films", "films");
        } else if (href === "/personnages") {
          handleNavigation("/personnages", "characters");
        } else if (href === "/planetes") {
          handleNavigation("/planetes", "planets");
        }
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "films":
        return <Films />;
      case "characters":
        return <Characters />;
      case "planets":
        return <Planets />;
      case "home":
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      {renderPage()}
    </div>
  );
}

export default App;