import { useState } from "react";
import { useNavigate } from "react-router";
import Card from "../components/Card";
import type { Film } from "../types";
import { useFetch } from "../hooks/useFetch";

export default function Films() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { data: films, loading, error } = useFetch<Film>("https://swapi.info/api/films");

  if (loading) {
    return (
      <main style={{ padding: "8px" }}>
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-content">
              <span className="title-bar-text">Films</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", textAlign: "center" }}>
            <p>Chargement des films...</p>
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
              <span className="title-bar-text">Films - Erreur</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", color: "red" }}>
            <p>Erreur: {error}</p>
          </div>
        </div>
      </main>
    );
  }

  if (!films || films.length === 0) {
    return (
      <main style={{ padding: "8px" }}>
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-content">
              <span className="title-bar-text">Films</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", textAlign: "center" }}>
            <p>Aucun film trouvé</p>
          </div>
        </div>
      </main>
    );
  }

  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main style={{ padding: "8px" }}>
      <div className="window">
        <div className="title-bar">
          <div className="title-bar-content">
            <span className="title-bar-text">Films</span>
          </div>
        </div>
        <div className="window-body" style={{ padding: "12px" }}>
          <div className="field-row" style={{ marginBottom: "12px" }}>
            <label htmlFor="search-films">Rechercher:</label>
          </div>
          <div style={{ marginBottom: "12px" }}>
            <input
              id="search-films"
              type="text"
              placeholder="Tapez le titre d'un film..."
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

          {filteredFilms.length === 0 && searchTerm ? (
            <div style={{ textAlign: "center", padding: "12px" }}>
              <p>Aucun film trouvé pour "{searchTerm}"</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "8px" }}>
              {filteredFilms.map((film) => (
                <div
                  key={film.url}
                  onClick={() => navigate(`/films/${encodeURIComponent(film.title)}`)}
                  style={{ cursor: "pointer" }}
                >
                  <Card
                    subtitle={`Episode ${film.episode_id}`}
                    title={film.title}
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