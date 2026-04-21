import { useParams, useNavigate } from "react-router";
import { useFetch } from "../hooks/useFetch";
import DetailView, { type DetailSection } from "../components/DetailView";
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

  const sections: DetailSection[] = [
    {
      title: "Caractéristiques géographiques",
      fields: [
        {
          label: "Climat",
          value: planet.climate,
          format: (climate: string) => (climate !== "unknown" ? climate : "Inconnu"),
        },
        {
          label: "Terrain",
          value: planet.terrain,
          format: (terrain: string) => (terrain !== "unknown" ? terrain : "Inconnu"),
        },
        {
          label: "Diamètre",
          value: planet.diameter,
          format: (diameter: string) => (diameter !== "unknown" ? `${diameter} km` : "Inconnu"),
        },
        {
          label: "Gravité",
          value: planet.gravity,
          format: (gravity: string) => (gravity !== "unknown" ? gravity : "Inconnue"),
        },
      ],
    },
    {
      title: "Données orbitales",
      fields: [
        {
          label: "Période de rotation",
          value: planet.rotation_period,
          format: (period: string) => (period !== "unknown" ? `${period} heures` : "Inconnue"),
        },
        {
          label: "Période orbitale",
          value: planet.orbital_period,
          format: (period: string) => (period !== "unknown" ? `${period} jours` : "Inconnue"),
        },
        {
          label: "Distance du soleil",
          value: planet.diameter,
          format: () => "N/A",
        },
        {
          label: "Surface aqueuse",
          value: planet.surface_water,
          format: (water: string) => (water !== "unknown" ? `${water}%` : "Inconnue"),
        },
      ],
    },
    {
      title: "Habitants et sociétés",
      fields: [
        {
          label: "Population",
          value: planet.population,
          format: (pop: string) => (pop !== "unknown" ? pop : "Inconnue"),
        },
        {
          label: "Résidents",
          value: planet.residents.length,
          format: (count: number) => `${count} résident(s)`,
        },
      ],
    },
    {
      title: "Apparitions",
      fields: [
        {
          label: "Films",
          value: planet.films.length,
          format: (count: number) => `${count} film(s)`,
        },
      ],
    },
  ];

  return <DetailView title={planet.name} backPath="/planets" sections={sections} />;
}
