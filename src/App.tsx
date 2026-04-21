import Header from "./components/Header";
import Home from "./pages/Home";
import Films from "./pages/Films";
import Characters from "./pages/Characters";
import Planets from "./pages/Planets";
import { useRouter } from "./hooks/useRouter";

function App() {
  const { currentPage, navigate } = useRouter("home");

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
    <div className="min-h-screen bg-black">
      <Header onNavigate={navigate} currentPage={currentPage} />
      {renderPage()}
    </div>
  );
}

export default App;