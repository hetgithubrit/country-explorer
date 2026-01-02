import useCountries from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";

const Home = ({ searchQuery, statusFilter }) => {
  const { countries, loading, error } = useCountries();

  const filteredCountries = countries.filter((country) => {
    const matchesSearch =
      country.name.common.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.cca3.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "independent" && country.independent === true) ||
      (statusFilter === "dependent" && country.independent === false);

    return matchesSearch && matchesStatus;
  });

  if (loading)
    return (
      <div className="container">
        <p>Loading countries...</p>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <p>Error: {error}</p>
      </div>
    );

  return (
    <div className="container">
      <div className="grid">
        {filteredCountries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
      {filteredCountries.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          No countries found matching your criteria.
        </p>
      )}
    </div>
  );
};

export default Home;
