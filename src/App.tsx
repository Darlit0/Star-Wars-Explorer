import { BrowserRouter, Routes, Route } from "react-router";
import Header from "./components/Header";
import Home from "./pages/Home";
import Films from "./pages/Films";
import Characters from "./pages/Characters";
import Planets from "./pages/Planets";
import CharacterDetail from "./pages/CharacterDetail";
import FilmDetail from "./pages/FilmDetail";
import PlanetDetail from "./pages/PlanetDetail";
import { ThemeProvider } from "./context/ThemeContext";
import { useTheme } from "./hooks/useTheme";

function AppContent() {
  const { theme } = useTheme();

  const bgColor = theme === "dark" ? "#008080" : "#e0e0e0";
  const bgPattern = theme === "dark"
    ? "linear-gradient(45deg, #0099cc 25%, #00ccff 25%, #00ccff 50%, #0099cc 50%, #0099cc 75%, #00ccff 75%, #00ccff)"
    : "linear-gradient(45deg, #cccccc 25%, #dddddd 25%, #dddddd 50%, #cccccc 50%, #cccccc 75%, #dddddd 75%, #dddddd)";

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: bgColor,
        backgroundImage: bgPattern,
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
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;