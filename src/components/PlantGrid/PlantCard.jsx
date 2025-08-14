export default function PlantCard({ plant, onAdd }) {
  return (
    <article className="card">
      <div className="emoji">{plant.image}</div>
      <h3 className="name">{plant.name}</h3>
      <button className="btn" onClick={onAdd}>
        Add to cart
      </button>
    </article>
  );
}
