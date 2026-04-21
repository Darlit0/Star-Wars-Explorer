import { BrowserRouter, Routes, Route } from "react-router";
import Header from "./components/Header";
import Home from "./pages/Home";
import Films from "./pages/Films";
import Characters from "./pages/Characters";
import Planets from "./pages/Planets";
import CharacterDetail from "./pages/CharacterDetail";
import FilmDetail from "./pages/FilmDetail";
import PlanetDetail from "./pages/PlanetDetail";

function AppContent() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#008080",
        backgroundImage: "linear-gradient(45deg, #0099cc 25%, #00ccff 25%, #00ccff 50%, #0099cc 50%, #0099cc 75%, #00ccff 75%, #00ccff)",
        backgroundSize: "40px 40px",
        padding: "8px",
      }}
    >
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/films" element={<Films />} />
        <Route path="/films/:title" element={<FilmDetail />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/characters/:name" element={<CharacterDetail />} />
        <Route path="/planets" element={<Planets />} />
        <Route path="/planets/:name" element={<PlanetDetail />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;