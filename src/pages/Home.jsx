
import { useEffect, useState } from 'react';
import PropertyCard from '../components/PropertyCard';

function Home() {

  const [properties, setProperties] = useState([]);

  useEffect(() => {

    const dummyProperties = [
      {
        id: 1,
        name: '2 BHK Apartment',
        location: 'Electronic City, Bangalore',
        price: 18000
      },
      {
        id: 2,
        name: '1 BHK Apartment',
        location: 'Whitefield, Bangalore',
        price: 12000
      },
      {
        id: 3,
        name: '3 BHK Apartment',
        location: 'Sarjapur, Bangalore',
        price: 25000
      }
    ];

    setProperties(dummyProperties);

  }, []);

  return (
    <div className="home">

      <h1>Find Your Perfect Rental Home</h1>

      <p>Discover comfortable homes at affordable prices.</p>

      <div className="property-list">

        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            name={property.name}
            location={property.location}
            price={property.price}
          />
        ))}

      </div>

    </div>
  );
}

export default Home;
