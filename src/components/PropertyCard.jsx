
import { useState } from 'react';

function PropertyCard({ name, location, price }) {

  const [isFavorite, setIsFavorite] = useState(false);

  function handleFavorite() {
    setIsFavorite(!isFavorite);
  }

  return (
    <div className="property-card">

      <h2>{name}</h2>

      <p>{location}</p>

      <h3>₹{price}/month</h3>

      <button onClick={handleFavorite}>
        {isFavorite ? '❤️ Remove Favorite' : '🤍 Add Favorite'}
      </button>

    </div>
  );
}

export default PropertyCard;
