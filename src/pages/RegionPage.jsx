import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

const RegionPage = () => {
  const navigate = useNavigate();

  return (
    <div className="container animate-fade">
      <button onClick={() => navigate(-1)} className="back-btn glass-card">
        <ArrowLeft size={18} />
        Back
      </button>
      <h1 className="page-title">Explore Regions</h1>
      <div className="grid">
        {regions.map((region) => (
          <div
            key={region}
            className="region-card glass-card animate-fade"
            onClick={() => navigate(`/region/${region}`)}
          >
            <h2>{region}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegionPage;
