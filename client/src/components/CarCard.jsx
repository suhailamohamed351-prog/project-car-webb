import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Gauge, Fuel, Settings2 } from "lucide-react";

export default function CarCard({ car }) {
  const image = car.image || car.images?.[0];
  const detailsPath = `/cars/${car._id}`;

  return (
    <motion.article
      className="car-card"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <Link to={detailsPath} className="car-image-wrap" aria-label={`View ${car.name}`}>
        {image ? <img src={image} alt={car.name} loading="lazy" /> : <span className="image-placeholder">AUTOVEX</span>}
        <span className="car-tag">{car.status || "Available"}</span>
        <span className="image-arrow"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="car-info">
        <div className="car-year">{car.year} <span>·</span> {car.make}</div>
        <Link to={detailsPath} className="car-name">{car.name}</Link>
        <div className="car-specs">
          <span><Gauge size={14} />{Number(car.mileage || 0).toLocaleString()} km</span>
          <span><Fuel size={14} />{car.fuel || "—"}</span>
          <span><Settings2 size={14} />{car.transmission || "—"}</span>
        </div>
        <div className="car-price-row">
          <strong>${Number(car.price).toLocaleString()}</strong>
          <Link to={detailsPath}>View details <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </motion.article>
  );
}
