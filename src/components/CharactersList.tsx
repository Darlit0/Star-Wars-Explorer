import Card from "./Card";
import type { Character } from "../types";

interface CharactersListProps {
  items: Character[];
}

export default function CharactersList({ items }: CharactersListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((character) => (
        <Card
          key={character.id}
          href={`/personnages/${character.id}`}
          title={character.name}
        />
      ))}
    </div>
  );
}