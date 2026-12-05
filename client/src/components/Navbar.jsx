import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const links = [
    ["Collection", "/cars"],
    ["Our story", "/about"],
    ["Services", "/services"],
    ["Contact", "/contact"]
  ];
  const isAdmin = user?.role === "admin";

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="nav-wrap">
      <nav className="container-shell nav" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="AUTOVEX home">
          <span className="brand-mark">A</span>
          <span>AUTOVEX<small>DRIVE BEYOND</small></span>
        </Link>
        <div className="nav-links">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path}>{label}</NavLink>
          ))}
        </div>
        <div className="nav-actions">
          {!user ? (
            <Link to="/login" className="nav-account">Sign in</Link>
          ) : isAdmin ? (
            <Link to="/admin" className="nav-account">Admin dashboard</Link>
          ) : null}
          {user ? (
            <button className="nav-cta" onClick={logout}>Log out</button>
          ) : (
            <Link to="/booking" className="nav-cta">Book a viewing <ArrowUpRight size={15} /></Link>
          )}
        </div>
        <button
          className="mobile-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {links.map(([label, path]) => (
              <NavLink onClick={closeMenu} to={path} key={path}>{label}</NavLink>
            ))}
            <Link to="/booking" className="mobile-booking" onClick={closeMenu}>Book a viewing</Link>
            {!user ? (
              <Link to="/login" onClick={closeMenu}>Sign in</Link>
            ) : isAdmin ? (
              <Link to="/admin" onClick={closeMenu}>Admin dashboard</Link>
            ) : null}
            {!user && <Link to="/register" onClick={closeMenu}>Create an account</Link>}
            {user && <button onClick={() => { logout(); closeMenu(); }}>Log out</button>}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
