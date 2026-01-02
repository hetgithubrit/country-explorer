import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useCountries from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";

const SelectedRegion = ({ searchQuery, statusFilter }) => {
  const { regionName } = useParams();
  const navigate = useNavigate();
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

    // If there is a search query, perform a global search (as requested)
    // Otherwise, filter by the selected region
    const matchesRegion =
      searchQuery.trim() !== "" ||
      country.region.toLowerCase() === regionName.toLowerCase();

    return matchesSearch && matchesStatus && matchesRegion;
  });

  if (loading)
    return (
      <div className="container">
        <p>Loading region details...</p>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <p>Error: {error}</p>
      </div>
    );

  return (
    <div className="container animate-fade">
      <button onClick={() => navigate(-1)} className="back-btn glass-card">
        <ArrowLeft size={18} />
        Back
      </button>
      <h1 className="page-title">
        {searchQuery.trim() !== ""
          ? `Search Results`
          : `Countries in ${regionName}`}
      </h1>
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

export default SelectedRegion;
