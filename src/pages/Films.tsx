import { useState } from "react";
import Card from "../components/Card";
import type { Film } from "../types";
import type { PageType } from "../hooks/useRouter";
import { useFetch } from "../hooks/useFetch";

interface FilmsProps {
  onNavigate: (page: PageType, detail?: string) => void;
}

export default function Films({ onNavigate }: FilmsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: films, loading, error } = useFetch<Film>("https://swapi.info/api/films");

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Films</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Chargement des films...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Films</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-red-400 text-lg">Erreur: {error}</p>
        </div>
      </main>
    );
  }

  if (!films || films.length === 0) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Films</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Aucun film trouvé</p>
        </div>
      </main>
    );
  }

  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-yellow-400">
        Films
      </h2>
      
      <div className="mb-8">
        <input
          type="text"
          placeholder="🔍 Rechercher un film..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-black border-2 border-yellow-400 text-yellow-100 placeholder-yellow-600 focus:outline-none focus:border-yellow-300 focus:drop-shadow-lg transition-all"
        />
      </div>

      {filteredFilms.length === 0 && searchTerm ? (
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Aucun film trouvé pour "{searchTerm}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFilms.map((film) => (
            <Card
              key={film.url}
              onClick={() => onNavigate("film-detail", film.title)}
              subtitle={`Episode ${film.episode_id}`}
              title={film.title}
            />
          ))}
        </div>
      )}
    </main>
  );
}