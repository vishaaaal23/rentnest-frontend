import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function OwnerDashboard() {
  const { user } = useAuth();

  const [properties, setProperties] = useState([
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
    }
  ]);

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');

  const [editingId, setEditingId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !location.trim() || !price || Number(price) <= 0) {
      return;
    }

    if (editingId !== null) {
      const updatedProperties = properties.map(property => {
        if (property.id === editingId) {
          return {
            ...property,
            name: name,
            location: location,
            price: Number(price)
          };
        }

        return property;
      });

      setProperties(updatedProperties);
      setEditingId(null);
    } else {
      const newProperty = {
        id: Date.now(),
        name: name,
        location: location,
        price: Number(price)
      };

      setProperties([...properties, newProperty]);
    }

    setName('');
    setLocation('');
    setPrice('');
  }

  function handleEdit(property) {
    setEditingId(property.id);
    setName(property.name);
    setLocation(property.location);
    setPrice(String(property.price));
  }

  function handleDelete(id) {
    const updatedProperties = properties.filter(
      property => property.id !== id
    );

    setProperties(updatedProperties);

    if (editingId === id) {
      setEditingId(null);
      setName('');
      setLocation('');
      setPrice('');
    }
  }

  return (
    <div className="dashboard">
      <h1>Owner Dashboard</h1>
      <p>Welcome, {user.email}</p>

      <h2>Total Properties: {properties.length}</h2>

      <h2>{editingId !== null ? 'Edit Property' : 'Add New Property'}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Property Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={e => setLocation(e.target.value)}
        />

        <input
          type="number"
          placeholder="Monthly Rent"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />

        <button type="submit">
          {editingId !== null ? 'Update Property' : 'Add Property'}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setName('');
              setLocation('');
              setPrice('');
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>My Properties</h2>

      {properties.length === 0 ? (
        <p>No properties added yet.</p>
      ) : (
        properties.map(property => (
          <div key={property.id} className="property-card">
            <h3>{property.name}</h3>
            <p>{property.location}</p>
            <p>₹{property.price}/month</p>

            <button onClick={() => handleEdit(property)}>
              Edit
            </button>

            <button onClick={() => handleDelete(property.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default OwnerDashboard;