import { useState } from "react";
import { useNavigate } from "react-router";
import Card from "../components/Card";
import type { Character } from "../types";
import { useFetch } from "../hooks/useFetch";

export default function Characters() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { data: characters, loading, error } = useFetch<Character>("https://swapi.info/api/people");

  if (loading) {
    return (
      <main style={{ padding: "8px" }}>
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-content">
              <span className="title-bar-text">Personnages</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", textAlign: "center" }}>
            <p>Chargement des personnages...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ padding: "8px" }}>
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-content">
              <span className="title-bar-text">Personnages - Erreur</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", color: "red" }}>
            <p>Erreur: {error}</p>
          </div>
        </div>
      </main>
    );
  }

  if (!characters || characters.length === 0) {
    return (
      <main style={{ padding: "8px" }}>
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-content">
              <span className="title-bar-text">Personnages</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", textAlign: "center" }}>
            <p>Aucun personnage trouvé</p>
          </div>
        </div>
      </main>
    );
  }

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main style={{ padding: "8px" }}>
      <div className="window">
        <div className="title-bar">
          <div className="title-bar-content">
            <span className="title-bar-text">Personnages</span>
          </div>
        </div>
        <div className="window-body" style={{ padding: "12px" }}>
          <div className="field-row" style={{ marginBottom: "12px" }}>
            <label htmlFor="search-characters">Rechercher:</label>
          </div>
          <div style={{ marginBottom: "12px" }}>
            <input
              id="search-characters"
              type="text"
              placeholder="Tapez le nom d'un personnage..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "4px",
                border: "2px inset #dfdfdf",
                fontFamily: "MS Sans Serif, Arial, sans-serif",
                fontSize: "14px",
              }}
            />
          </div>

          {filteredCharacters.length === 0 && searchTerm ? (
            <div style={{ textAlign: "center", padding: "12px" }}>
              <p>Aucun personnage trouvé pour "{searchTerm}"</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "8px" }}>
              {filteredCharacters.map((character) => (
                <div
                  key={character.url}
                  onClick={() => navigate(`/characters/${encodeURIComponent(character.name)}`)}
                  style={{ cursor: "pointer" }}
                >
                  <Card
                    subtitle={character.birth_year || "Année inconnue"}
                    title={character.name}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}