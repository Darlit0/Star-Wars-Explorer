import { useParams, useNavigate } from "react-router";
import { useFetch } from "../hooks/useFetch";
import type { Film } from "../types";

export default function FilmDetail() {
  const { title: filmName } = useParams<{ title: string }>();
  const navigate = useNavigate();
  const { data: films, loading, error } = useFetch<Film>("https://swapi.info/api/films");

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/films")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-yellow-300">Chargement...</p>
      </main>
    );
  }

  if (error || !films) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/films")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-red-400">Erreur lors du chargement</p>
      </main>
    );
  }

  const film = films.find((f) => f.title === decodeURIComponent(filmName || ""));

  if (!film) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/films")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-yellow-300">Film non trouvé</p>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => navigate("/films")} className="text-yellow-300 hover:text-yellow-100 mb-6 transition-colors">
        ← Retour
      </button>

      <div className="star-wars-card rounded-lg p-8">
        <h1 className="text-4xl font-bold text-yellow-400 mb-2">{film.title}</h1>
        <p className="text-yellow-300 mb-6">Episode {film.episode_id}</p>

        <div className="grid grid-cols-2 gap-6 mb-8 text-yellow-100">
          <div>
            <p className="text-yellow-400 font-bold">Date de sortie</p>
            <p>{new Date(film.release_date).toLocaleDateString("fr-FR")}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Réalisateur</p>
            <p>{film.director}</p>
          </div>

          <div className="col-span-2">
            <p className="text-yellow-400 font-bold">Producteur(s)</p>
            <p>{film.producer}</p>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-yellow-400 font-bold mb-3">Synopsis</p>
          <p className="text-yellow-100 text-sm leading-relaxed italic">{film.opening_crawl}</p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-yellow-100 text-sm">
          <div>
            <p className="text-yellow-400 font-bold">Personnages ({film.characters.length})</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Planètes ({film.planets.length})</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Vaisseaux ({film.starships.length})</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Véhicules ({film.vehicles.length})</p>
          </div>
        </div>
      </div>
    </main>
  );
}
