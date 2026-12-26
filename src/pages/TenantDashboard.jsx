import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function TenantDashboard() {
  const { user } = useAuth();

  const [properties] = useState([
    {
      id: 1,
      name: '2 BHK Apartment',
      location: 'Electronic City, Bangalore',
      price: 18000
    },
    {
      id: 2,
      name: '1 BHK Flat',
      location: 'Whitefield, Bangalore',
      price: 12000
    },
    {
      id: 3,
      name: '3 BHK Apartment',
      location: 'Sarjapur, Bangalore',
      price: 25000
    },
    {
      id: 4,
      name: '2 BHK Flat',
      location: 'Koramangala, Bangalore',
      price: 20000
    }
  ]);

  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  const displayedProperties = showFavorites
    ? properties.filter(property => favorites.includes(property.id))
    : properties;

  return (
    <div className="dashboard">
      <h1>Tenant Dashboard</h1>

      <p>Welcome, {user.email}</p>

      <h2>My Dashboard</h2>

      <p>Total Available Properties: {properties.length}</p>

      <p>My Favorite Properties: {favorites.length}</p>

      <button onClick={() => setShowFavorites(false)}>
        All Properties
      </button>

      <button onClick={() => setShowFavorites(true)}>
        My Favorites
      </button>

      <h2>
        {showFavorites ? 'My Favorite Properties' : 'Available Properties'}
      </h2>

      {displayedProperties.length === 0 ? (
        <p>No favorite properties yet.</p>
      ) : (
        displayedProperties.map(property => (
          <div key={property.id} className="property-card">
            <h3>{property.name}</h3>

            <p>{property.location}</p>

            <p>₹{property.price}/month</p>

            <button onClick={() => toggleFavorite(property.id)}>
              {favorites.includes(property.id)
                ? 'Remove from Favorites'
                : 'Add to Favorites'}
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TenantDashboard;