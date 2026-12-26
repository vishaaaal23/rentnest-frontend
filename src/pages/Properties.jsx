import { useEffect, useState } from 'react';
import { getProperties } from '../services/propertyService';

function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProperties() {
      try {
        const response = await getProperties();

        setProperties(response.data);
      } catch (error) {
        setError('Unable to fetch properties');
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();
  }, []);

  if (loading) {
    return <h2>Loading properties...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Available Properties</h1>

      {properties.length === 0 ? (
        <p>No properties available.</p>
      ) : (
        properties.map(property => (
          <div key={property.id} className="property-card">
            <h2>{property.name}</h2>
            <p>{property.location}</p>
            <p>₹{property.price}/month</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Properties;