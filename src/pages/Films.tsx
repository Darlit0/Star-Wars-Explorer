import Card from "../components/Card";
import type { Film } from "../types";

const filmsData: Film[] = [
  { id: 1, episode: 4, title: "A New Hope", image: "/images/a-new-hope.webp" },
  { id: 2, episode: 5, title: "The Empire Strikes Back", image: "/images/the-empire-strikes-back.webp" },
  { id: 3, episode: 6, title: "Return of the Jedi", image: "/images/return-of-the-jedi.webp" },
  { id: 4, episode: 1, title: "The Phantom Menace", image: "/images/the-phantom-menace.webp" },
  { id: 5, episode: 2, title: "Attack of the Clones", image: "/images/attack-of-the-clones.webp" },
  { id: 6, episode: 3, title: "Revenge of the Sith", image: "/images/revenge-of-the-sith.webp" },
];

export default function Films() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-yellow-400">
        Films
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filmsData.map((film) => (
          <Card
            key={film.id}
            href={`/films/${film.id}`}
            subtitle={`Episode ${film.episode}`}
            title={film.title}
            image={film.image}
          />
        ))}
      </div>
    </main>
  );
}