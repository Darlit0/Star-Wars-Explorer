import CharactersList from "../components/CharactersList";
import type { Character } from "../types";

const charactersData: Character[] = [
  { id: 1, name: "Luke Skywalker" },
  { id: 2, name: "Leia Organa" },
  { id: 3, name: "Han Solo" },
  { id: 4, name: "Darth Vader" },
  { id: 5, name: "Yoda" },
  { id: 6, name: "Obi-Wan Kenobi" },
  { id: 7, name: "Princess Leia" },
  { id: 8, name: "Chewbacca" },
  { id: 9, name: "C-3PO" },
];

export default function Characters() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-yellow-400">
        Personnages
      </h2>
      <CharactersList items={charactersData} />
    </main>
  );
}