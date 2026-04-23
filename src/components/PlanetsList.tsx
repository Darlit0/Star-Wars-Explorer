import { memo } from "react";
import Card from "./Card";
import type { Planet } from "../types";

interface PlanetsListProps {
  items: Planet[];
  onItemClick?: (planetName: string) => void;
}

function PlanetsList({ items, onItemClick }: PlanetsListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((planet) => (
        <Card
          key={planet.url}
          onClick={() => onItemClick?.(planet.name)}
          subtitle={planet.climate || "Climat inconnu"}
          title={planet.name}
        />
      ))}
    </div>
  );
}
export default memo(PlanetsList);