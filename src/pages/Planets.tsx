import PlanetsList from "../components/PlanetsList";
import type { Planet } from "../types";

const planetsData: Planet[] = [
  { id: 1, name: "Tatooine" },
  { id: 2, name: "Alderaan" },
  { id: 3, name: "Naboo" },
  { id: 4, name: "Coruscant" },
  { id: 5, name: "Kashyyyk" },
  { id: 6, name: "Dagobah" },
  { id: 7, name: "Endor" },
  { id: 8, name: "Bespin" },
  { id: 9, name: "Hoth" },
];

export default function Planets() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-yellow-400">
        Planètes
      </h2>
      <PlanetsList items={planetsData} />
    </main>
  );
}