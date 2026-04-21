import Card from "./Card";
import type { Film } from "../types";

interface FilmsListProps {
  items: Film[];
}

export default function FilmsList({ items }: FilmsListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((film) => (
        <Card
          key={film.id}
          href={`/films/${film.id}`}
          subtitle={`Episode ${film.episode}`}
          title={film.title}
          image={film.image}
        />
      ))}
    </div>
  );
}
