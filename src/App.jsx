import { useState, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";
import RegionPage from "./pages/RegionPage";
import SelectedRegion from "./pages/SelectedRegion";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleFilter = useCallback((filter) => {
    setStatusFilter(filter);
  }, []);

  return (
    <Router>
      <div className="app">
        <Header onSearch={handleSearch} onFilter={handleFilter} />
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <Home searchQuery={searchQuery} statusFilter={statusFilter} />
              }
            />
            <Route path="/country/:countryName" element={<CountryDetails />} />
            <Route path="/country-region" element={<RegionPage />} />
            <Route
              path="/region/:regionName"
              element={
                <SelectedRegion
                  searchQuery={searchQuery}
                  statusFilter={statusFilter}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
