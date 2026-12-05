import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, CalendarDays, CheckCircle2 } from "lucide-react";
import { api } from "../services/api";

function localDateTimeValue(date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 16);
}

function suggestedAppointment() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(10, 0, 0, 0);
  return date;
}

export default function Booking() {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loadingCars, setLoadingCars] = useState(true);
  const [carsError, setCarsError] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: searchParams.get("vehicle") || "",
    appointmentType: "Viewing",
    appointmentAt: localDateTimeValue(suggestedAppointment()),
    notes: ""
  });

  useEffect(() => {
    let active = true;
    api("/vehicles")
      .then((data) => {
        if (!active) return;
        const availableCars = data.vehicles.filter((car) => car.status === "Available");
        setCars(availableCars);
        if (!availableCars.some((car) => car._id === searchParams.get("vehicle"))) {
          setForm((current) => ({ ...current, vehicle: availableCars[0]?._id || "" }));
        }
      })
      .catch((requestError) => { if (active) setCarsError(requestError.message); })
      .finally(() => { if (active) setLoadingCars(false); });
    return () => { active = false; };
  }, [searchParams]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSuccess(false);
    try {
      await api("/bookings", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          appointmentAt: new Date(form.appointmentAt).toISOString()
        })
      });
      setSuccess(true);
      setForm((current) => ({
        ...current,
        name: "",
        email: "",
        phone: "",
        notes: ""
      }));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  const canBook = !loadingCars && cars.length > 0;

  return (
    <main className="page-main">
      <section className="page-hero booking-hero">
        <div className="container-shell">
          <span className="eyebrow">MAKE IT YOURS</span>
          <h1>Take the wheel <em>in person.</em></h1>
          <p>Choose a time to see or test drive a vehicle. Our team will confirm your appointment directly.</p>
        </div>
      </section>
      <section className="container-shell booking-layout">
        <div className="booking-intro">
          <span className="booking-icon"><CalendarDays size={23} /></span>
          <span className="eyebrow">A PERSONAL INTRODUCTION</span>
          <h2>Your next drive<br /><em>starts here.</em></h2>
          <p>Tell us which vehicle you have in mind and when works for you. This is an appointment request; our team will be in touch to confirm availability.</p>
          <div className="booking-promise"><CheckCircle2 size={17} /> No payment required to request an appointment</div>
          <Link to="/cars" className="text-link">Browse the collection <ArrowUpRight size={16} /></Link>
        </div>
        <form className="form-card booking-form" onSubmit={submit}>
          <span className="eyebrow">APPOINTMENT REQUEST</span>
          <h2>Plan your visit</h2>
          {success && <p className="success-box" role="status">Thanks — your request is in. We’ll contact you to confirm the appointment.</p>}
          {error && <p className="error-box" role="alert">{error}</p>}
          {carsError && <p className="notice" role="status">Vehicle inventory could not be loaded: {carsError}</p>}
          {!loadingCars && !carsError && cars.length === 0 && (
            <p className="notice" role="status">There are no available vehicles to book right now. Please contact our team for assistance.</p>
          )}
          <label>
            Vehicle
            <select required disabled={!canBook} value={form.vehicle} onChange={(event) => setForm({ ...form, vehicle: event.target.value })}>
              {loadingCars && <option value="">Loading available vehicles…</option>}
              {!loadingCars && cars.length === 0 && <option value="">No available vehicles</option>}
              {cars.map((car) => <option key={car._id} value={car._id}>{car.year} {car.name}</option>)}
            </select>
          </label>
          <div className="booking-fields">
            <label>
              Appointment type
              <select value={form.appointmentType} onChange={(event) => setForm({ ...form, appointmentType: event.target.value })}>
                <option value="Viewing">Private viewing</option>
                <option value="Test drive">Test drive</option>
              </select>
            </label>
            <label>
              Preferred date and time
              <input
                type="datetime-local"
                required
                min={localDateTimeValue(new Date(Date.now() + 60 * 60 * 1000))}
                value={form.appointmentAt}
                onChange={(event) => setForm({ ...form, appointmentAt: event.target.value })}
              />
            </label>
          </div>
          <div className="booking-fields">
            <label>
              Your name
              <input required maxLength="100" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </label>
            <label>
              Email address
              <input required type="email" maxLength="254" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </label>
          </div>
          <label>
            Phone number <span className="optional-label">Optional</span>
            <input type="tel" maxLength="40" autoComplete="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          </label>
          <label>
            Anything we should know? <span className="optional-label">Optional</span>
            <textarea rows="3" maxLength="1000" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
          </label>
          <button disabled={busy || !canBook} className="btn btn-gold full">{busy ? "Sending request…" : "Request appointment"} <ArrowUpRight size={16} /></button>
          <p className="form-disclaimer">Your preferred time is not confirmed until our team contacts you.</p>
        </form>
      </section>
    </main>
  );
}
