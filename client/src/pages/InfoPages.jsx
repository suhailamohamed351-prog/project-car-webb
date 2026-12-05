import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, Handshake, ShieldCheck, Wrench } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { api } from "../services/api";

export function About() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container-shell">
          <span className="eyebrow">OUR STORY</span>
          <h1>Driven by <em>distinction.</em></h1>
          <p>We bring a more considered approach to discovering and owning exceptional vehicles.</p>
        </div>
      </section>
      <Reveal>
        <section className="container-shell info-layout">
          <div><span className="eyebrow">WHO WE ARE</span><h2>Good journeys begin with <em>good choices.</em></h2></div>
          <div>
            <p className="large-copy">AUTOVEX is a premium automotive company built around a simple idea: the experience of finding your next vehicle should be every bit as rewarding as driving it.</p>
            <p>Our team combines product knowledge, careful vehicle selection and attentive service to help customers make confident decisions. We value transparency, quality and relationships that last.</p>
            <Link to="/contact" className="btn btn-gold">Meet our team <ArrowUpRight size={16} /></Link>
          </div>
        </section>
      </Reveal>
      <div className="about-photo" role="img" aria-label="Premium vehicle on an open road" />
      <Reveal>
        <section className="container-shell section">
          <SectionHeading eyebrow="WHAT GUIDES US" title="Our principles" />
          <div className="benefit-grid">
            <div><ShieldCheck /><h3>Integrity</h3><p>Clear information and honest guidance at every step.</p></div>
            <div><BadgeCheck /><h3>Quality</h3><p>A careful eye for vehicles that meet our standards.</p></div>
            <div><Handshake /><h3>Relationships</h3><p>Personal service built on trust and long-term care.</p></div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}

const services = [
  ["Vehicle sourcing", "Looking for something specific? Tell us what matters and our team can help identify the right vehicle."],
  ["Personal viewings", "Arrange a one-to-one viewing and take the time to explore the details that matter to you."],
  ["Ownership support", "Get practical guidance and ongoing assistance throughout your ownership journey."],
  ["Trade-in enquiries", "Discuss your current vehicle with our team and explore your next move."]
];

export function Services() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container-shell">
          <span className="eyebrow">HOW WE HELP</span>
          <h1>Service with <em>purpose.</em></h1>
          <p>Thoughtful support, tailored around your needs.</p>
        </div>
      </section>
      <Reveal>
        <section className="container-shell section">
          <div className="service-grid">
            {services.map(([title, description], index) => (
              <article key={title} className="service-card">
                <span>0{index + 1}</span><Wrench />
                <h2>{title}</h2><p>{description}</p>
                <Link to={index === 1 ? "/booking" : "/contact"}>
                  {index === 1 ? "Book a viewing" : "Talk to our team"} <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}

export function Contact() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <div className="container-shell">
          <span className="eyebrow">START A CONVERSATION</span>
          <h1>We’re here to <em>help.</em></h1>
          <p>Tell us what you’re looking for. Our team will be glad to help.</p>
        </div>
      </section>
      <Reveal>
        <section className="container-shell contact-layout">
          <div>
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>Let’s find the right <em>way forward.</em></h2>
            <div className="contact-detail"><small>EMAIL</small><a href="mailto:hello@autovex.example">hello@autovex.example</a></div>
            <div className="contact-detail"><small>PHONE</small><a href="tel:+252610000000">+252 61 000 0000</a></div>
            <div className="contact-detail"><small>LOCATION</small><span>Mogadishu, Somalia</span></div>
            <Link to="/booking" className="text-link contact-booking">Prefer to visit? Book an appointment <ArrowUpRight size={16} /></Link>
          </div>
          <ContactForm />
        </section>
      </Reveal>
    </main>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      await api("/inquiries", { method: "POST", body: JSON.stringify(form) });
      setNotice("Thank you. Your message has been sent.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form-card contact-form" onSubmit={submit}>
      <span className="eyebrow">WE’LL BE IN TOUCH</span>
      <h3>Send us a message</h3>
      {notice && <p className="notice" role="status">{notice}</p>}
      <label>Full name<input required maxLength="100" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
      <label>Email address<input required type="email" maxLength="254" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
      <label>Phone number <span className="optional-label">Optional</span><input type="tel" maxLength="40" autoComplete="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
      <label>How can we help?<textarea required rows="5" maxLength="2000" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>
      <button disabled={busy} className="btn btn-gold full">{busy ? "Sending…" : "Send message"} <ArrowUpRight size={16} /></button>
    </form>
  );
}
