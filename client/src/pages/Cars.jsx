import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { api } from "../services/api";
import { demoCars } from "../data/demoCars";
import CarCard from "../components/CarCard";
import LoadingCard from "../components/LoadingCard";

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [make, setMake] = useState("All");
  const [fuel, setFuel] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [sort, setSort] = useState("featured");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api("/vehicles")
      .then((data) => {
        if (active) setCars(data.vehicles.length ? data.vehicles : demoCars);
      })
      .catch(() => {
        if (active) {
          setCars(demoCars);
          setError("Live inventory is unavailable. Showing sample vehicles for now.");
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const makes = ["All", ...new Set(cars.map((car) => car.make).filter(Boolean))];
  const fuels = ["All", ...new Set(cars.map((car) => car.fuel).filter(Boolean))];
  const transmissions = ["All", ...new Set(cars.map((car) => car.transmission).filter(Boolean))];
  const filtered = useMemo(() => cars
    .filter((car) => (make === "All" || car.make === make)
      && (fuel === "All" || car.fuel === fuel)
      && (transmission === "All" || car.transmission === transmission)
      && `${car.name} ${car.make} ${car.model}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === "low") return Number(a.price) - Number(b.price);
      if (sort === "high") return Number(b.price) - Number(a.price);
      if (sort === "newest") return Number(b.year) - Number(a.year);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || Number(b.year) - Number(a.year);
    }), [cars, make, fuel, transmission, search, sort]);

  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container-shell">
          <span className="eyebrow">THE AUTOVEX COLLECTION</span>
          <h1>Find your <em>drive.</em></h1>
          <p>A considered selection of vehicles chosen for their character, capability and craftsmanship.</p>
        </div>
      </section>
      <section className="container-shell inventory-section">
        <div className="inventory-head">
          <div>
            <span className="eyebrow">AVAILABLE VEHICLES</span>
            <h2>Explore the collection <small>({loading ? "…" : filtered.length})</small></h2>
          </div>
          <label className="search-box">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search make or model..."
              aria-label="Search vehicles by make or model"
            />
          </label>
        </div>
        <div className="filters" aria-label="Vehicle filters">
          <span className="filter-label"><SlidersHorizontal size={16} /> Filters</span>
          <select aria-label="Filter by make" value={make} onChange={(event) => setMake(event.target.value)}>
            {makes.map((value) => <option key={value}>{value}</option>)}
          </select>
          <select aria-label="Filter by fuel type" value={fuel} onChange={(event) => setFuel(event.target.value)}>
            {fuels.map((value) => <option key={value}>{value}</option>)}
          </select>
          <select aria-label="Filter by transmission" value={transmission} onChange={(event) => setTransmission(event.target.value)}>
            {transmissions.map((value) => <option key={value}>{value}</option>)}
          </select>
          <select aria-label="Sort vehicles" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Sort: Featured</option>
            <option value="newest">Year: newest first</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
        {error && <p className="notice" role="status">{error}</p>}
        {loading ? (
          <div className="car-grid">{Array.from({ length: 6 }, (_, index) => <LoadingCard key={index} />)}</div>
        ) : filtered.length ? (
          <div className="car-grid">{filtered.map((car) => <CarCard key={car._id} car={car} />)}</div>
        ) : (
          <div className="empty-state"><h3>No matching vehicles</h3><p>Try adjusting your search or filters to see more of the collection.</p></div>
        )}
      </section>
    </main>
  );
}
