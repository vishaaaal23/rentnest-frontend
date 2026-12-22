
function PropertyCard(props) {
  return (
    <div className="property-card">

      <h2>{props.name}</h2>

      <p>{props.location}</p>

      <h3>₹{props.price}/month</h3>

      <button>View Details</button>

    </div>
  );
}

export default PropertyCard;
