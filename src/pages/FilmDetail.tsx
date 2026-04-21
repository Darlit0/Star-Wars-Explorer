import { useParams, useNavigate } from "react-router";
import { useFetch } from "../hooks/useFetch";
import DetailView, { type DetailSection } from "../components/DetailView";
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

  const sections: DetailSection[] = [
    {
      title: "Informations générales",
      fields: [
        {
          label: "Numéro d'épisode",
          value: film.episode_id,
        },
        {
          label: "Date de sortie",
          value: film.release_date,
          format: (date: string) => new Date(date).toLocaleDateString("fr-FR"),
        },
        {
          label: "Réalisateur",
          value: film.director,
        },
        {
          label: "Producteur(s)",
          value: film.producer,
        },
      ],
    },
    {
      title: "Synopsis",
      fields: [
        {
          label: "Générique d'ouverture",
          value: film.opening_crawl,
          colSpan: 2,
        },
      ],
    },
    {
      title: "Contenus associés",
      fields: [
        {
          label: "Personnages",
          value: film.characters.length,
          format: (count: number) => `${count} personnage(s)`,
        },
        {
          label: "Planètes",
          value: film.planets.length,
          format: (count: number) => `${count} planète(s)`,
        },
        {
          label: "Vaisseaux",
          value: film.starships.length,
          format: (count: number) => `${count} vaisseau(x)`,
        },
        {
          label: "Véhicules",
          value: film.vehicles.length,
          format: (count: number) => `${count} véhicule(s)`,
        },
      ],
    },
  ];

  return <DetailView title={film.title} backPath="/films" sections={sections} />;
}
