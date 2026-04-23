import { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router";
import PlanetsList from "../components/PlanetsList";
import type { Planet } from "../types";
import { useFetch } from "../hooks/useFetch";

export default function Planets() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { data: planets, loading, error } = useFetch<Planet>("https://swapi.info/api/planets");

  const handlePlanetClick = useCallback(
    (planetName: string) => {
      navigate(`/planets/${encodeURIComponent(planetName)}`);
    },
    [navigate]
  );

  const filteredPlanets = useMemo(
    () => planets?.filter((planet) => planet.name.toLowerCase().includes(searchTerm.toLowerCase())) || [],
    [planets, searchTerm]
  );

  if (loading) {
    return (
      <main style={{ padding: "8px" }}>
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-content">
              <span className="title-bar-text">Planètes</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", textAlign: "center" }}>
            <p>Chargement des planètes...</p>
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
              <span className="title-bar-text">Planètes - Erreur</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", color: "red" }}>
            <p>Erreur: {error}</p>
          </div>
        </div>
      </main>
    );
  }

  if (!planets || planets.length === 0) {
    return (
      <main style={{ padding: "8px" }}>
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-content">
              <span className="title-bar-text">Planètes</span>
            </div>
          </div>
          <div className="window-body" style={{ padding: "12px", textAlign: "center" }}>
            <p>Aucune planète trouvée</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={{ padding: "8px" }}>
      <div className="window">
        <div className="title-bar">
          <div className="title-bar-content">
            <span className="title-bar-text">Planètes</span>
          </div>
        </div>
        <div className="window-body" style={{ padding: "12px" }}>
          <div className="field-row" style={{ marginBottom: "12px" }}>
            <label htmlFor="search-planets">Rechercher:</label>
          </div>
          <div style={{ marginBottom: "12px" }}>
            <input
              id="search-planets"
              type="text"
              placeholder="Tapez le nom d'une planète..."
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

          {filteredPlanets.length === 0 && searchTerm ? (
            <div style={{ textAlign: "center", padding: "12px" }}>
              <p>Aucune planète trouvée pour "{searchTerm}"</p>
            </div>
          ) : (
            <PlanetsList items={filteredPlanets} onItemClick={handlePlanetClick} />
          )}
        </div>
      </div>
    </main>
  );
}