import Header from "./components/Header";
import Home from "./pages/Home";
import Films from "./pages/Films";
import Characters from "./pages/Characters";
import Planets from "./pages/Planets";
import CharacterDetail from "./pages/CharacterDetail";
import FilmDetail from "./pages/FilmDetail";
import PlanetDetail from "./pages/PlanetDetail";
import { useRouter } from "./hooks/useRouter";

function App() {
  const { currentPage, currentDetail, navigate } = useRouter("home");

  const renderPage = () => {
    switch (currentPage) {
      case "film-detail":
        return <FilmDetail filmName={currentDetail || ""} onBack={() => navigate("films")} />;
      case "films":
        return <Films onNavigate={navigate} />;
      case "character-detail":
        return <CharacterDetail characterName={currentDetail || ""} onBack={() => navigate("characters")} />;
      case "characters":
        return <Characters onNavigate={navigate} />;
      case "planet-detail":
        return <PlanetDetail planetName={currentDetail || ""} onBack={() => navigate("planets")} />;
      case "planets":
        return <Planets onNavigate={navigate} />;
      case "home":
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header onNavigate={navigate} currentPage={currentPage} />
      {renderPage()}
    </div>
  );
}

export default App;