import "./AnimalCard.css";

function AnimalCard({ name, type, habitat, description, image }) {
  return (
    <div className="animal-card">
      <img src={image} alt={name} className="animal-image" />
      <div className="animal-info">
        <span className="animal-badge">{type}</span>
        <h2>{name}</h2>
        <p className="habitat">
          <strong>Բնակավայրը՝</strong> {habitat}
        </p>
        <p className="description">{description}</p>
      </div>
    </div>
  );
}

export default AnimalCard;