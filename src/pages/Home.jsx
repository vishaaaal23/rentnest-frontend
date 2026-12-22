
import PropertyCard from '../components/PropertyCard';

function Home() {
  return (
    <div className="home">

      <h1>Find Your Perfect Rental Home</h1>

      <p>Discover comfortable homes at affordable prices.</p>

      <div className="property-list">

        <PropertyCard
          name="2 BHK Apartment"
          location="Electronic City, Bangalore"
          price="18000"
        />

        <PropertyCard
          name="1 BHK Apartment"
          location="Whitefield, Bangalore"
          price="12000"
        />

        <PropertyCard
          name="3 BHK Apartment"
          location="Sarjapur, Bangalore"
          price="25000"
        />

      </div>

    </div>
  );
}

export default Home;
