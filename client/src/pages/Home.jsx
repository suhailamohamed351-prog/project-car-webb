import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, ShieldCheck, Sparkles, Headphones, MoveUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { demoCars } from "../data/demoCars";
import CarCard from "../components/CarCard";
import LoadingCard from "../components/LoadingCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadFeatured() {
      try {
        const featured = await api("/vehicles?featured=true");
        const inventory = featured.vehicles.length
          ? featured.vehicles
          : (await api("/vehicles")).vehicles;
        if (active) setCars(inventory.length ? inventory.slice(0, 3) : demoCars.slice(0, 3));
      } catch {
        if (active) {
          setCars(demoCars.slice(0, 3));
          setError("Live inventory is unavailable. Showing sample vehicles for now.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadFeatured();
    return () => { active = false; };
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="container-shell hero-content">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow hero-eyebrow"><i /> THE ART OF THE DRIVE</span>
            <h1>Move with<br /><em>intention.</em></h1>
            <p>A distinctive collection of exceptional automobiles, selected for those who see every journey as an opportunity.</p>
            <div className="hero-buttons">
              <Link to="/cars" className="btn btn-gold">Explore collection <ArrowUpRight size={17} /></Link>
              <Link to="/about" className="text-link">Discover AUTOVEX <ArrowUpRight size={16} /></Link>
            </div>
          </motion.div>
          <div className="hero-bottom">
            <span>01 — 03 / THE COLLECTION</span>
            <a href="#collection">SCROLL TO EXPLORE <ArrowDown size={14} /></a>
          </div>
        </div>
        <div className="hero-vertical">PRECISION · PERFORMANCE · PRESENCE</div>
      </section>

      <section className="stats-strip" aria-label="AUTOVEX at a glance">
        <div className="container-shell stats-grid">
          <div><strong>250<span>+</span></strong><small>Vehicles sourced</small></div>
          <div><strong>18</strong><small>Premium marques</small></div>
          <div><strong>12<span>+</span></strong><small>Years of expertise</small></div>
          <div><strong>98<span>%</span></strong><small>Client satisfaction</small></div>
        </div>
      </section>

      <Reveal>
        <section className="section container-shell" id="collection">
          <div className="section-top">
            <SectionHeading
              eyebrow="A CURATED SELECTION"
              title="The collection"
              description="Exceptional design. Considered performance. Find the vehicle that feels unmistakably yours."
            />
            <Link className="outline-link" to="/cars">View all vehicles <ArrowUpRight size={16} /></Link>
          </div>
          {error && <p className="notice">{error}</p>}
          <div className="car-grid">
            {loading
              ? Array.from({ length: 3 }, (_, index) => <LoadingCard key={index} />)
              : cars.map((car) => <CarCard key={car._id} car={car} />)}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="manifesto">
          <div className="manifesto-image" />
          <div className="manifesto-content">
            <span className="eyebrow">THE AUTOVEX STANDARD</span>
            <h2>More than a car.<br /><em>A point of view.</em></h2>
            <p>We believe choosing a vehicle should feel as considered as the drive itself. Our team brings expertise, transparency and a personal approach to every detail.</p>
            <Link to="/about" className="btn btn-light">Our story <ArrowUpRight size={16} /></Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section container-shell">
          <SectionHeading
            eyebrow="THE DIFFERENCE"
            title="Confidence in every detail"
            description="A seamless experience, from the first conversation to the open road."
          />
          <div className="benefit-grid">
            <div><ShieldCheck /><h3>Carefully selected</h3><p>Every vehicle is reviewed with attention to condition, provenance and quality.</p></div>
            <div><Sparkles /><h3>Personal approach</h3><p>Clear guidance and a tailored experience built around what matters to you.</p></div>
            <div><Headphones /><h3>Here for the journey</h3><p>Our relationship does not end when you collect your keys. We’re here when you need us.</p></div>
          </div>
        </section>
      </Reveal>

      <section className="cta-band">
        <div className="container-shell cta-inner">
          <div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Find your next <em>great drive.</em></h2></div>
          <Link to="/booking" className="btn btn-gold">Book a viewing <MoveUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
