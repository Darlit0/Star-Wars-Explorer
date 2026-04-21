import { useParams, useNavigate } from "react-router";
import { useFetch } from "../hooks/useFetch";
import DetailView, { type DetailSection } from "../components/DetailView";
import type { Character } from "../types";

export default function CharacterDetail() {
  const { name: characterName } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { data: characters, loading, error } = useFetch<Character>("https://swapi.info/api/people");

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/characters")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-yellow-300">Chargement...</p>
      </main>
    );
  }

  if (error || !characters) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/characters")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-red-400">Erreur lors du chargement</p>
      </main>
    );
  }

  const character = characters.find((c) => c.name === decodeURIComponent(characterName || ""));

  if (!character) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate("/characters")} className="text-yellow-300 hover:text-yellow-100 mb-6">
          ← Retour
        </button>
        <p className="text-yellow-300">Personnage non trouvé</p>
      </main>
    );
  }

  const sections: DetailSection[] = [
    {
      title: "Caractéristiques physiques",
      fields: [
        {
          label: "Taille",
          value: character.height,
          format: (height: string) => (height !== "unknown" ? `${height} cm` : "Inconnue"),
        },
        {
          label: "Masse",
          value: character.mass,
          format: (mass: string) => (mass !== "unknown" ? `${mass} kg` : "Inconnue"),
        },
        {
          label: "Couleur de cheveux",
          value: character.hair_color,
          format: (color: string) => (color !== "unknown" ? color : "Inconnue"),
        },
        {
          label: "Couleur de peau",
          value: character.skin_color,
          format: (color: string) => (color !== "unknown" ? color : "Inconnue"),
        },
        {
          label: "Couleur des yeux",
          value: character.eye_color,
          format: (color: string) => (color !== "unknown" ? color : "Inconnue"),
        },
        {
          label: "Genre",
          value: character.gender,
          format: (gender: string) => (gender !== "unknown" ? gender : "Inconnu"),
        },
      ],
    },
    {
      title: "Informations personnelles",
      fields: [
        {
          label: "Année de naissance",
          value: character.birth_year,
          format: (year: string) => (year !== "unknown" ? year : "Inconnue"),
        },
        {
          label: "Monde d'origine",
          value: character.homeworld,
          format: (url: string) => (url && url !== "unknown" ? url.split("/").filter(Boolean).pop() || "Inconnu" : "Inconnu"),
        },
      ],
    },
    {
      title: "Apparitions",
      fields: [
        {
          label: "Films",
          value: character.films.length,
          format: (count: number) => `${count} film(s)`,
        },
        {
          label: "Espèces",
          value: character.species.length,
          format: (count: number) => `${count} espèce(s)`,
        },
        {
          label: "Véhicules",
          value: character.vehicles.length,
          format: (count: number) => `${count} véhicule(s)`,
        },
        {
          label: "Vaisseaux",
          value: character.starships.length,
          format: (count: number) => `${count} vaisseau(x)`,
        },
      ],
    },
  ];

  return <DetailView title={character.name} backPath="/characters" sections={sections} />;
}
