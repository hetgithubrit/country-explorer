import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useCountries from "../hooks/useCountries";
import "./CountryDetails.css";

const CountryDetails = () => {
  const { countryName } = useParams();
  const navigate = useNavigate();
  const { countries, loading, error } = useCountries();
  const [country, setCountry] = useState(null);

  useEffect(() => {  
    if (countries.length > 0) {
      const found = countries.find(
        (c) => c.name.common.toLowerCase() === countryName.toLowerCase()
      );
      setCountry(found);
    }
  }, [countries, countryName]);

  const getBorderName = (code) => {
    const borderCountry = countries.find((c) => c.cca3 === code);
    return borderCountry ? borderCountry.name.common : code;
  };

  if (loading)
    return (
      <div className="container">
        <p>Loading details...</p>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <p>Error: {error}</p>
      </div>
    );
  if (!country)
    return (
      <div className="container">
        <p>Country not found.</p>
      </div>
    );

  return (
    <div className="container animate-fade">
      <button onClick={() => navigate(-1)} className="back-btn glass-card">
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="details-layout">
        <div className="details-flag">
          <img src={country.flags.svg} alt={`${country.name.common} flag`} />
        </div>

        <div className="details-info">
          <h1>{country.name.common}</h1>

          <div className="info-grid">
            <p>
              <strong>Common Name:</strong> {country.name.common}
            </p>
            <p>
              <strong>Code:</strong> {country.cca3}
            </p>
            <p>
              <strong>Region:</strong> {country.region}
            </p>
            <p>
              <strong>Independent:</strong> {country.independent ? "Yes" : "No"}
            </p>
          </div>

          <div className="borders-section">
            <h3>Border Countries:</h3>
            <div className="border-list">
              {country.borders?.length > 0 ? (
                country.borders.map((code) => (
                  <Link
                    key={code}
                    to={`/country/${getBorderName(code)}`}
                    className="border-link glass-card"
                  >
                    {getBorderName(code)}
                  </Link>
                ))
              ) : (
                <p>None</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
