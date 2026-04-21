import Card from "../components/Card";
import type { Character } from "../types";
import type { PageType } from "../hooks/useRouter";
import { useFetch } from "../hooks/useFetch";

interface CharactersProps {
  onNavigate: (page: PageType, detail?: string) => void;
}

export default function Characters({ onNavigate }: CharactersProps) {
  const { data: characters, loading, error } = useFetch<Character>("https://swapi.info/api/people");

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Personnages</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Chargement des personnages...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Personnages</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-red-400 text-lg">Erreur: {error}</p>
        </div>
      </main>
    );
  }

  if (!characters || characters.length === 0) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Personnages</h2>
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Aucun personnage trouvé</p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-yellow-400">
        Personnages
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((character) => (
          <Card
            key={character.url}
            onClick={() => onNavigate("character-detail", character.name)}
            subtitle={character.birth_year || "Année inconnue"}
            title={character.name}
          />
        ))}
      </div>
    </main>
  );
}