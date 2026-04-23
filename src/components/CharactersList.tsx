import { memo } from "react";
import Card from "./Card";
import type { Character } from "../types";

interface CharactersListProps {
  items: Character[];
  onItemClick?: (characterName: string) => void;
}

function CharactersList({ items, onItemClick }: CharactersListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((character) => (
        <Card
          key={character.url}
          onClick={() => onItemClick?.(character.name)}
          subtitle={character.birth_year || "Année inconnue"}
          title={character.name}
        />
      ))}
    </div>
  );
}
export default memo(CharactersList);