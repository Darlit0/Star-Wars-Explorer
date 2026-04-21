import { useParams, useNavigate } from "react-router";
import { useFetch } from "../hooks/useFetch";
import type { Planet } from "../types";

export default function PlanetDetail() {
  const { name: planetName } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { data: planets, loading, error } = useFetch<Planet>("https://swapi.info/api/planets");

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/planets")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-yellow-300">Chargement...</p>
      </main>
    );
  }

  if (error || !planets) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/planets")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-red-400">Erreur lors du chargement</p>
      </main>
    );
  }

  const planet = planets.find((p) => p.name === decodeURIComponent(planetName || ""));

  if (!planet) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/planets")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-yellow-300">Planète non trouvée</p>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => navigate("/planets")} className="text-yellow-300 hover:text-yellow-100 mb-6 transition-colors">
        ← Retour
      </button>

      <div className="star-wars-card rounded-lg p-8">
        <h1 className="text-4xl font-bold text-yellow-400 mb-6">{planet.name}</h1>

        <div className="grid grid-cols-2 gap-6 text-yellow-100">
          <div>
            <p className="text-yellow-400 font-bold">Climat</p>
            <p>{planet.climate || "Inconnu"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Terrain</p>
            <p>{planet.terrain || "Inconnu"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Diamètre</p>
            <p>{planet.diameter ? `${planet.diameter} km` : "Inconnu"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Gravité</p>
            <p>{planet.gravity || "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Période de rotation</p>
            <p>{planet.rotation_period ? `${planet.rotation_period} heures` : "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Période orbitale</p>
            <p>{planet.orbital_period ? `${planet.orbital_period} jours` : "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Surface aqueuse</p>
            <p>{planet.surface_water ? `${planet.surface_water}%` : "0%"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Population</p>
            <p>{planet.population || "Inconnue"}</p>
          </div>

          <div className="col-span-2">
            <p className="text-yellow-400 font-bold">Résidents ({planet.residents.length})</p>
            <p className="text-sm">{planet.residents.length} résident(s)</p>
          </div>

          <div className="col-span-2">
            <p className="text-yellow-400 font-bold">Apparitions ({planet.films.length})</p>
            <p className="text-sm">{planet.films.length} film(s)</p>
          </div>
        </div>
      </div>
    </main>
  );
}
