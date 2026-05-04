const PropertyCard = ({ image, title, price, location }) => {
  return (
    <div className="property-card">
      <img src={image} alt={title} />
      <div className="info">
        <h3>{title}</h3>
        <p className="price">{price}</p>
        <p className="location">{location}</p>
      </div>
    </div>
  );
};

export default PropertyCard;

