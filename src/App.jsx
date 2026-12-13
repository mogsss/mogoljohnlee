import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { Home, About, Projects, Contact, NotFound } from "./Portfolio";

function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const titles = {
      "/": "Web & Mobile Developer",
      "/projects": "Selected Work",
      "/about": "About",
      "/contact": "Let’s Talk",
    };
    document.title = `John Lee Mogol — ${titles[pathname] || "Page Not Found"}`;
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Link
            className="brand"
            to="/"
            aria-label="John Lee Mogol, home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-symbol">
              jm<span>.</span>
            </span>
            <span className="brand-name">
              JOHN LEE MOGOL
              <br />
              <small>DEVELOPER & CREATIVE THINKER</small>
            </span>
          </Link>
          <button
            className="menu-toggle icon-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            className={menuOpen ? "navigation is-open" : "navigation"}
            aria-label="Main navigation"
          >
            {[
              ["/", "Home"],
              ["/projects", "Work"],
              ["/about", "About"],
            ].map(([to, label]) => (
              <NavLink key={to} to={to} end onClick={() => setMenuOpen(false)}>
                {label}
              </NavLink>
            ))}
            <Link
              className="nav-contact"
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Let’s talk <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      </header>
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer container">
        <Link className="footer-name" to="/">
          John Lee Mogol<span>.</span>
        </Link>
        <p>
          © {new Date().getFullYear()} · Built with care, in the Philippines.
        </p>
        <a href="https://github.com/mogsss" target="_blank" rel="noreferrer">
          GitHub <Github size={16} />
        </a>
        <a href="#main" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Site />
    </BrowserRouter>
  );
}
