import { useParams, useNavigate } from "react-router";
import { useFetch } from "../hooks/useFetch";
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

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => navigate("/characters")} className="text-yellow-300 hover:text-yellow-100 mb-6 transition-colors">
        ← Retour
      </button>

      <div className="star-wars-card rounded-lg p-8">
        <h1 className="text-4xl font-bold text-yellow-400 mb-6">{character.name}</h1>

        <div className="grid grid-cols-2 gap-6 text-yellow-100">
          <div>
            <p className="text-yellow-400 font-bold">Année de naissance</p>
            <p>{character.birth_year || "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Genre</p>
            <p>{character.gender || "Inconnu"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Taille</p>
            <p>{character.height ? `${character.height} cm` : "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Masse</p>
            <p>{character.mass ? `${character.mass} kg` : "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Couleur de cheveux</p>
            <p>{character.hair_color || "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Couleur de peau</p>
            <p>{character.skin_color || "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Couleur des yeux</p>
            <p>{character.eye_color || "Inconnue"}</p>
          </div>

          <div>
            <p className="text-yellow-400 font-bold">Monde d'origine</p>
            <p className="text-sm">{character.homeworld ? character.homeworld.split("/").pop() : "Inconnu"}</p>
          </div>

          <div className="col-span-2">
            <p className="text-yellow-400 font-bold mb-2">Apparitions ({character.films.length})</p>
            <p className="text-sm">{character.films.length} film(s)</p>
          </div>
        </div>
      </div>
    </main>
  );
}
