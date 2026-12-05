import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { CarFront, Edit3, Inbox, Plus, Trash2 } from "lucide-react";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

const blankVehicle = {
  name: "",
  make: "",
  model: "",
  year: new Date().getFullYear(),
  price: "",
  mileage: 0,
  fuel: "Petrol",
  transmission: "Automatic",
  engine: "",
  description: "",
  image: "",
  status: "Available",
  featured: false
};

const editableVehicleFields = Object.keys(blankVehicle);
const vehicleFields = [
  ["name", "Vehicle name"], ["make", "Make"], ["model", "Model"],
  ["year", "Year", "number"], ["price", "Price", "number"],
  ["mileage", "Mileage", "number"], ["fuel", "Fuel type"],
  ["transmission", "Transmission"], ["engine", "Engine"], ["image", "Image URL"]
];
const bookingStatuses = ["New", "Confirmed", "Completed", "Cancelled"];

function formatAppointment(value) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

export default function Admin() {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(blankVehicle);
  const [editing, setEditing] = useState(null);
  const [tab, setTab] = useState("cars");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [vehicleData, inquiryData, bookingData] = await Promise.all([
        api("/vehicles"),
        api("/inquiries"),
        api("/bookings")
      ]);
      setCars(vehicleData.vehicles);
      setInquiries(inquiryData.inquiries);
      setBookings(bookingData.bookings);
      setNotice("");
    } catch (error) {
      setNotice(error.message);
    }
  }, []);

  useEffect(() => {
    if (user?.role === "admin") load();
  }, [user, load]);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") {
    return (
      <main className="container-shell not-found">
        <span className="eyebrow">RESTRICTED AREA</span>
        <h1>Admin access only</h1>
        <p>Your account does not have administrator permissions.</p>
      </main>
    );
  }

  async function saveVehicle(event) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    const payload = Object.fromEntries(editableVehicleFields.map((key) => [key, form[key]]));
    payload.year = Number(payload.year);
    payload.price = Number(payload.price);
    payload.mileage = Number(payload.mileage);
    try {
      await api(editing ? `/vehicles/${editing}` : "/vehicles", {
        method: editing ? "PUT" : "POST",
        body: JSON.stringify(payload)
      });
      setForm({ ...blankVehicle });
      setEditing(null);
      setNotice("Vehicle saved successfully.");
      await load();
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeVehicle(id) {
    if (!window.confirm("Delete this vehicle?")) return;
    setNotice("");
    try {
      await api(`/vehicles/${id}`, { method: "DELETE" });
      setNotice("Vehicle deleted.");
      await load();
    } catch (error) {
      setNotice(error.message);
    }
  }

  async function updateInquiry(id, status) {
    setNotice("");
    try {
      await api(`/inquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      await load();
    } catch (error) {
      setNotice(error.message);
    }
  }

  async function updateBooking(id, status) {
    setNotice("");
    try {
      await api(`/bookings/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      await load();
    } catch (error) {
      setNotice(error.message);
    }
  }

  function editVehicle(vehicle) {
    setForm(Object.fromEntries(editableVehicleFields.map((key) => [key, vehicle[key] ?? blankVehicle[key]])));
    setEditing(vehicle._id);
    setNotice("");
  }

  return (
    <main className="container-shell admin-page">
      <div className="admin-heading">
        <div><span className="eyebrow">CONTROL CENTRE</span><h1>Admin <em>dashboard.</em></h1></div>
        <span className="admin-user">Signed in as {user.name}</span>
      </div>
      {notice && <p className="notice" role="status">{notice}</p>}
      <div className="admin-stats">
        <div><CarFront /><span>Vehicles</span><b>{cars.length}</b></div>
        <div><Inbox /><span>Enquiries</span><b>{inquiries.length}</b></div>
        <div><Inbox /><span>Appointments</span><b>{bookings.length}</b></div>
      </div>
      <div className="admin-tabs" role="tablist" aria-label="Dashboard sections">
        <button role="tab" aria-selected={tab === "cars"} className={tab === "cars" ? "active" : ""} onClick={() => setTab("cars")}>Inventory</button>
        <button role="tab" aria-selected={tab === "inquiries"} className={tab === "inquiries" ? "active" : ""} onClick={() => setTab("inquiries")}>Enquiries</button>
        <button role="tab" aria-selected={tab === "bookings"} className={tab === "bookings" ? "active" : ""} onClick={() => setTab("bookings")}>Appointments</button>
      </div>

      {tab === "cars" && (
        <div className="admin-grid">
          <section className="admin-table-wrap">
            <div className="admin-table-head">
              <h2>Vehicle inventory</h2>
              <button className="btn btn-gold" onClick={() => { setForm({ ...blankVehicle }); setEditing(null); setNotice(""); }}>
                <Plus size={16} /> Add vehicle
              </button>
            </div>
            {cars.length ? cars.map((car) => (
              <div className="admin-row" key={car._id}>
                {car.image ? <img src={car.image} alt="" /> : <div className="admin-image-placeholder"><CarFront size={18} /></div>}
                <div><b>{car.name}</b><small>{car.year} · ${Number(car.price).toLocaleString()}</small></div>
                <button aria-label={`Edit ${car.name}`} onClick={() => editVehicle(car)}><Edit3 size={16} /></button>
                <button aria-label={`Delete ${car.name}`} onClick={() => removeVehicle(car._id)}><Trash2 size={16} /></button>
              </div>
            )) : <p className="admin-empty">No vehicles yet. Add one to get started.</p>}
          </section>

          <form className="form-card admin-form" onSubmit={saveVehicle}>
            <h2>{editing ? "Edit vehicle" : "Add a vehicle"}</h2>
            {vehicleFields.map(([key, label, type = "text"]) => (
              <label key={key}>
                {label}
                <input
                  type={type}
                  required={["name", "make", "model", "year", "price"].includes(key)}
                  min={type === "number" ? 0 : undefined}
                  step={key === "price" ? "0.01" : "1"}
                  value={form[key] ?? ""}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                />
              </label>
            ))}
            <label>Description<textarea rows="4" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
            <label>Status
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                <option>Available</option><option>Reserved</option><option>Sold</option>
              </select>
            </label>
            <label className="check-label"><input type="checkbox" checked={Boolean(form.featured)} onChange={(event) => setForm({ ...form, featured: event.target.checked })} /> Feature on homepage</label>
            <button disabled={busy} className="btn btn-gold full">{busy ? "Saving…" : "Save vehicle"}</button>
          </form>
        </div>
      )}

      {tab === "inquiries" && (
        <section className="admin-table-wrap">
          <h2>Customer enquiries</h2>
          {inquiries.length ? inquiries.map((inquiry) => (
            <div className="inquiry-row" key={inquiry._id}>
              <div><b>{inquiry.name}</b><small>{inquiry.email} · {inquiry.phone || "No phone"}</small><p>{inquiry.message}</p></div>
              <select aria-label={`Update enquiry from ${inquiry.name}`} value={inquiry.status} onChange={(event) => updateInquiry(inquiry._id, event.target.value)}>
                <option>New</option><option>Contacted</option><option>Closed</option>
              </select>
            </div>
          )) : <p className="admin-empty">No enquiries to show.</p>}
        </section>
      )}

      {tab === "bookings" && (
        <section className="admin-table-wrap">
          <h2>Viewing and test-drive requests</h2>
          {bookings.length ? bookings.map((booking) => (
            <div className="booking-row" key={booking._id}>
              <div className="booking-row-main">
                <b>{booking.name} · {booking.appointmentType}</b>
                <small>{booking.email} · {booking.phone || "No phone"}</small>
                <small>{booking.vehicle?.name || "Vehicle unavailable"} · {formatAppointment(booking.appointmentAt)}</small>
                {booking.notes && <p>{booking.notes}</p>}
              </div>
              <select aria-label={`Update appointment from ${booking.name}`} value={booking.status} onChange={(event) => updateBooking(booking._id, event.target.value)}>
                {bookingStatuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
          )) : <p className="admin-empty">No appointment requests yet.</p>}
        </section>
      )}
    </main>
  );
}
