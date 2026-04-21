import { useState } from "react";
import Card from "../components/Card";
import type { Character } from "../types";
import type { PageType } from "../hooks/useRouter";
import { useFetch } from "../hooks/useFetch";

interface CharactersProps {
  onNavigate: (page: PageType, detail?: string) => void;
}

export default function Characters({ onNavigate }: CharactersProps) {
  const [searchTerm, setSearchTerm] = useState("");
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

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-yellow-400">
        Personnages
      </h2>
      
      <div className="mb-8">
        <input
          type="text"
          placeholder="🔍 Rechercher un personnage..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-black border-2 border-yellow-400 text-yellow-100 placeholder-yellow-600 focus:outline-none focus:border-yellow-300 focus:drop-shadow-lg transition-all"
        />
      </div>

      {filteredCharacters.length === 0 && searchTerm ? (
        <div className="flex justify-center items-center py-12">
          <p className="text-yellow-300 text-lg">Aucun personnage trouvé pour "{searchTerm}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCharacters.map((character) => (
            <Card
              key={character.url}
              onClick={() => onNavigate("character-detail", character.name)}
              subtitle={character.birth_year || "Année inconnue"}
              title={character.name}
            />
          ))}
        </div>
      )}
    </main>
  );
}