
import { useState } from 'react';
import PropertyCard from '../components/PropertyCard';

function Properties() {

  // Search state
  const [search, setSearch] = useState('');

  // Sorting state
  const [sortOrder, setSortOrder] = useState('default');

  // BHK filter state
  const [bhkFilter, setBhkFilter] = useState('all');

  // Property data
  const properties = [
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
    },
    {
      id: 4,
      name: '2 BHK Flat',
      location: 'Koramangala, Bangalore',
      price: 20000
    }
  ];

  // Search and filter properties
  const filteredProperties = properties.filter(property => {

    const matchesSearch =
      property.name.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    const matchesBhk =
      bhkFilter === 'all' ||
      property.name.toLowerCase().includes(bhkFilter.toLowerCase());

    return matchesSearch && matchesBhk;
  });

  // Copy array before sorting
  const sortedProperties = [...filteredProperties];

  // Sort by price
  if (sortOrder === 'lowToHigh') {
    sortedProperties.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === 'highToLow') {
    sortedProperties.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="properties-page">

      <h1>Explore Properties</h1>
      <p>Find your perfect rental home with RentNest.</p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by property or location"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* BHK Filter */}
      <select
        value={bhkFilter}
        onChange={(e) => setBhkFilter(e.target.value)}
      >
        <option value="all">All Properties</option>
        <option value="1 BHK">1 BHK</option>
        <option value="2 BHK">2 BHK</option>
        <option value="3 BHK">3 BHK</option>
      </select>

      {/* Price Sorting */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="default">Default Sorting</option>
        <option value="lowToHigh">Price: Low to High</option>
        <option value="highToLow">Price: High to Low</option>
      </select>

      {/* Property Cards */}
      <div className="property-list">

        {sortedProperties.length > 0 ? (

          sortedProperties.map(property => (
            <PropertyCard
              key={property.id}
              name={property.name}
              location={property.location}
              price={property.price}
            />
          ))

        ) : (

          <p>No properties found.</p>

        )}

      </div>

    </div>
  );
}

export default Properties;
