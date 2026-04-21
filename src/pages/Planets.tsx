import { useState } from "react";
import Card from "../components/Card";
import type { Planet } from "../types";
import type { PageType } from "../hooks/useRouter";
import { useFetch } from "../hooks/useFetch";

interface PlanetsProps {
  onNavigate: (page: PageType, detail?: string) => void;
}

export default function Planets({ onNavigate }: PlanetsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: planets, loading, error } = useFetch<Planet>("https://swapi.info/api/planets");

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Planètes</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Chargement des planètes...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Planètes</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-red-400 text-lg">Erreur: {error}</p>
        </div>
      </main>
    );
  }

  if (!planets || planets.length === 0) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Planètes</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Aucune planète trouvée</p>
        </div>
      </main>
    );
  }

  const filteredPlanets = planets.filter((planet) =>
    planet.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-yellow-400">
        Planètes
      </h2>
      
      <div className="mb-8">
        <input
          type="text"
          placeholder="🔍 Rechercher une planète..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-black border-2 border-yellow-400 text-yellow-100 placeholder-yellow-600 focus:outline-none focus:border-yellow-300 focus:drop-shadow-lg transition-all"
        />
      </div>

      {filteredPlanets.length === 0 && searchTerm ? (
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Aucune planète trouvée pour "{searchTerm}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlanets.map((planet) => (
            <Card
              key={planet.url}
              onClick={() => onNavigate("planet-detail", planet.name)}
              subtitle={planet.climate || "Climat inconnu"}
              title={planet.name}
            />
          ))}
        </div>
      )}
    </main>
  );
}