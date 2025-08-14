import PlantCard from "./PlantCard";
import "./plant-grid.css";

export default function PlantGrid({ plants, onAdd }) {
  return (
    <section className="grid">
      {plants.map((plant) => (
        <PlantCard key={plant.id} plant={plant} onAdd={() => onAdd(plant.id)} />
      ))}
    </section>
  );
}
