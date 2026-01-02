import { Link } from "react-router-dom";
import "./CountryCard.css";

const CountryCard = ({ country }) => {
  return (
    <Link
      to={`/country/${country.name.common}`}
      className="country-card glass-card animate-fade"
    >
      <div className="flag-wrapper">
        <img src={country.flags.svg} alt={`${country.name.common} flag`} />
      </div>
      <div className="card-content">
        <h3>{country.name.common}</h3>
        <p>
          <strong>Code:</strong> {country.cca3}
        </p>
        <p>
          <strong>Region:</strong> {country.region}
        </p>
        <div className="borders">
          <strong>Borders:</strong>{" "}
          {country.borders?.slice(0, 3).join(", ") || "None"}
          {country.borders?.length > 3 && "..."}
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;
