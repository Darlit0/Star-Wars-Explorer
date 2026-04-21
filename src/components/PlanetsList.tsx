import Card from "./Card";
import type { Planet } from "../types";

interface PlanetsListProps {
  items: Planet[];
}

export default function PlanetsList({ items }: PlanetsListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((planet) => (
        <Card
          key={planet.id}
          href={`/planetes/${planet.id}`}
          title={planet.name}
        />
      ))}
    </div>
  );
}
