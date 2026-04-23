import { memo } from "react";
import Card from "./Card";
import type { Film } from "../types";

interface FilmsListProps {
  items: Film[];
  onItemClick?: (filmTitle: string) => void;
}

function FilmsList({ items, onItemClick }: FilmsListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((film) => (
        <Card
          key={film.url}
          onClick={() => onItemClick?.(film.title)}
          subtitle={`Episode ${film.episode_id}`}
          title={film.title}
        />
      ))}
    </div>
  );
}
export default memo(FilmsList);