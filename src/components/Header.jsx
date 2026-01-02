import { useState, useEffect } from "react";
import { Search, Globe, ChevronDown, Moon, Sun } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Header.css";

const Header = ({ onSearch, onFilter }) => {
  const [search, setSearch] = useState("");
  const [isDependent, setIsDependent] = useState("all");
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isRegionPage = location.pathname === "/country-region";

  useEffect(() => {
    onSearch(search);
  }, [search, onSearch]);

  useEffect(() => {
    onFilter(isDependent);
  }, [isDependent, onFilter]);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.setAttribute(
      "data-theme",
      newTheme ? "dark" : "light"
    );
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <Globe size={24} />
          <span>Country Explorer</span>
        </Link>

        {!isRegionPage && (
          <div className="controls">
            <div className="search-wrapper">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search by name, region, code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-wrapper">
              <select
                value={isDependent}
                onChange={(e) => setIsDependent(e.target.value)}
              >
                <option value="all">Status</option>
                <option value="independent">Independent</option>
                <option value="dependent">Dependent</option>
              </select>
              <ChevronDown size={16} className="chevron" />
            </div>
          </div>
        )}

        <nav className="nav">
          <Link to="/country-region" className="nav-link">
            Regions
          </Link>
          <button onClick={toggleTheme} className="theme-toggle">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
