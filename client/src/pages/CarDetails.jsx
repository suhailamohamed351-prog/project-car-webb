import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { api } from "../services/api";
import { demoCars } from "../data/demoCars";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "I would like to know more about this vehicle."
};

export default function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(() => demoCars.find((item) => item._id === id) || null);
  const [loading, setLoading] = useState(!id?.startsWith("demo-"));
  const [error, setError] = useState("");
  const [form, setForm] = useState(initialForm);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    if (id?.startsWith("demo-")) {
      setCar(demoCars.find((item) => item._id === id) || null);
      setLoading(false);
      setError("");
      return () => { active = false; };
    }

    setLoading(true);
    api(`/vehicles/${id}`)
      .then((data) => { if (active) setCar(data.vehicle); })
      .catch((requestError) => {
        if (active) {
          setCar(null);
          setError(requestError.message);
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      await api("/inquiries", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          vehicle: car?._id?.startsWith("demo-") ? undefined : car?._id
        })
      });
      setNotice("Thank you. Your enquiry has been sent.");
      setForm(initialForm);
    } catch (requestError) {
      setNotice(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <main className="container-shell detail-page">
        <div className="detail-skeleton skeleton" />
        <p className="loading-copy">Loading vehicle details…</p>
      </main>
    );
  }

  if (!car) {
    return (
      <main className="container-shell not-found">
        <span className="eyebrow">{error ? "UNABLE TO LOAD VEHICLE" : "VEHICLE NOT FOUND"}</span>
        <h1>{error || "This vehicle is no longer available."}</h1>
        <Link to="/cars" className="btn btn-gold">Back to collection</Link>
      </main>
    );
  }

  const image = car.image || car.images?.[0];
  const bookingUrl = `/booking?vehicle=${encodeURIComponent(car._id)}`;

  return (
    <main className="container-shell detail-page">
      <Link to="/cars" className="back-link"><ArrowLeft size={15} /> Back to collection</Link>
      <div className="detail-grid">
        <div>
          {image
            ? <img className="detail-image" src={image} alt={car.name} />
            : <div className="detail-image image-placeholder">AUTOVEX</div>}
          <div className="detail-caption"><span>THE AUTOVEX COLLECTION</span><span>{car.year} / {car.make}</span></div>
          <div className="detail-description">
            <span className="eyebrow">OVERVIEW</span>
            <h2>Designed to make<br /><em>every journey count.</em></h2>
            <p>{car.description || "Contact our team to learn more about this exceptional vehicle."}</p>
          </div>
        </div>
        <aside className="detail-aside">
          <span className="eyebrow">{car.status || "AVAILABLE"}</span>
          <h1>{car.name}</h1>
          <div className="detail-price">${Number(car.price).toLocaleString()}</div>
          <p className="detail-note">Speak with our team for availability, vehicle history and a personalised viewing.</p>
          <div className="spec-list">
            {[["Year", car.year], ["Mileage", `${Number(car.mileage || 0).toLocaleString()} km`], ["Fuel", car.fuel], ["Transmission", car.transmission], ["Engine", car.engine || "Contact for details"]].map(([label, value]) => (
              <div key={label}><span>{label}</span><b>{value}</b></div>
            ))}
          </div>
          <Link to={bookingUrl} className="btn btn-gold full booking-cta">Book a viewing or test drive <ArrowUpRight size={16} /></Link>
          <form className="form-card" onSubmit={submit}>
            <h3>Enquire about this vehicle</h3>
            {notice && <p className="notice" role="status">{notice}</p>}
            <input required maxLength="100" autoComplete="name" placeholder="Your name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            <input required type="email" maxLength="254" autoComplete="email" placeholder="Email address" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            <input type="tel" maxLength="40" autoComplete="tel" placeholder="Phone number" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
            <textarea required maxLength="2000" rows="4" placeholder="Your message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
            <button disabled={busy} className="btn btn-gold full">{busy ? "Sending…" : "Send enquiry"} <ArrowUpRight size={16} /></button>
          </form>
        </aside>
      </div>
    </main>
  );
}
