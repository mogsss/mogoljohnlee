import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { ArrowUpRight, Github, MessageCircle, Moon, Sun } from "lucide-react";
import { Home, About, Projects, Contact, NotFound } from "./Portfolio";
import usePortfolioMotion from "./usePortfolioMotion";
import VisitorCounter from "./VisitorCounter";

function Site() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );
  const explicitTheme = useRef(false);
  const themeTransition = useRef(null);
  const themeRevision = useRef(0);
  const intendedTheme = useRef(theme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavigation, setMobileNavigation] = useState(
    () => window.matchMedia("(max-width: 900px)").matches,
  );
  const [navInstant, setNavInstant] = useState(false);
  const menuButton = useRef(null);
  const { pathname, hash } = useLocation();
  usePortfolioMotion(pathname);

  useEffect(() => {
    try {
      explicitTheme.current = ["light", "dark"].includes(
        localStorage.getItem("portfolio-theme"),
      );
    } catch {
      /* Theme switching also works when storage is unavailable. */
    }
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystem = () => {
      if (!explicitTheme.current)
        setTheme(systemTheme.matches ? "dark" : "light");
    };
    systemTheme.addEventListener("change", followSystem);
    return () => systemTheme.removeEventListener("change", followSystem);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    intendedTheme.current = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#10171f" : "#f7faf8");
  }, [theme]);

  const toggleTheme = (event) => {
    const nextTheme = intendedTheme.current === "dark" ? "light" : "dark";
    intendedTheme.current = nextTheme;
    explicitTheme.current = true;
    const revision = ++themeRevision.current;
    themeTransition.current?.skipTransition();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const instant = reduced || event.detail === 0;
    event.currentTarget.dataset.instant = String(instant);
    const apply = () => {
      if (revision !== themeRevision.current) return;
      flushSync(() => setTheme(nextTheme));
      document.documentElement.dataset.theme = nextTheme;
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch {
        /* Keep the selected theme for this visit. */
      }
    };
    if (instant || !document.startViewTransition) {
      apply();
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    const transition = document.startViewTransition(apply);
    themeTransition.current = transition;
    transition.ready
      .then(() => {
        if (revision !== themeRevision.current) return;
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 450,
            easing: "cubic-bezier(0.77, 0, 0.175, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        /* Skipping an interrupted transition rejects ready normally. */
      });
    transition.finished
      .finally(() => {
        if (themeTransition.current === transition)
          themeTransition.current = null;
      })
      .catch(() => {});
  };

  useEffect(() => {
    const tablet = window.matchMedia("(max-width: 900px)");
    const closeOnDesktop = () => {
      setMobileNavigation(tablet.matches);
      if (!tablet.matches) setMenuOpen(false);
    };
    tablet.addEventListener("change", closeOnDesktop);
    return () => tablet.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setNavInstant(true);
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (hash)
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    const titles = {
      "/": "Web & Mobile Developer",
      "/projects": "Projects",
      "/about": "About",
      "/contact": "Let’s Talk",
    };
    document.title = `John Lee Mogol — ${titles[pathname] || "Page Not Found"}`;
  }, [pathname, hash]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" data-nav-instant={navInstant}>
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
              John Lee Mogol
              <br />
              <small>Web & mobile developer</small>
            </span>
          </Link>
          <div className="header-controls">
            <button
              type="button"
              className="theme-toggle icon-button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={toggleTheme}
            >
              <Sun className="theme-sun" size={25} aria-hidden="true" />
              <Moon className="theme-moon" size={25} aria-hidden="true" />
            </button>
            <button
              ref={menuButton}
              type="button"
              className="menu-toggle icon-button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="navigation"
              onClick={(event) => {
                setNavInstant(event.detail === 0);
                setMenuOpen((open) => !open);
              }}
            >
              <svg
                className="menu-glyph"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path className="menu-line-top" d="M4 12h16" />
                <path className="menu-line-middle" d="M4 12h16" />
                <path className="menu-line-bottom" d="M4 12h16" />
              </svg>
            </button>
          </div>
          <nav
            id="navigation"
            className={menuOpen ? "navigation is-open" : "navigation"}
            aria-label="Main navigation"
            inert={mobileNavigation && !menuOpen}
            onClickCapture={(event) => setNavInstant(event.detail === 0)}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(event.relatedTarget) &&
                event.relatedTarget !== menuButton.current &&
                !event.relatedTarget?.classList?.contains("navigation-backdrop")
              ) {
                setNavInstant(true);
                setMenuOpen(false);
              }
            }}
          >
            {[
              ["/", "Home"],
              ["/projects", "Projects"],
              ["/about", "About"],
            ].map(([to, label]) => (
              <NavLink key={to} to={to} end onClick={() => setMenuOpen(false)}>
                {label}
              </NavLink>
            ))}
            <NavLink
              className={({ isActive }) =>
                `nav-contact${isActive ? " active" : ""}`
              }
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Let's talk
              <ArrowUpRight size={16} />
            </NavLink>
          </nav>
        </div>
      </header>
      <button
        type="button"
        className={`navigation-backdrop${menuOpen ? " is-open" : ""}`}
        data-nav-instant={navInstant}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        aria-label="Close navigation menu"
        tabIndex={-1}
        onClick={() => {
          setMenuOpen(false);
          menuButton.current?.focus();
        }}
      />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer container">
        <VisitorCounter />
        <Link className="footer-name" to="/">
          John Lee Mogol<span>.</span>
        </Link>
        <a href="https://github.com/mogsss" target="_blank" rel="noreferrer">
          GitHub <Github size={16} />
        </a>
        <a href="#main" className="back-top">
          Back to top ↑
        </a>
      </footer>
      <a
        className="floating-message"
        href="https://www.facebook.com/ugh.mogs/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message John Lee on Facebook (opens in a new tab)"
        title="Message me on Facebook"
      >
        <MessageCircle size={26} strokeWidth={1.8} aria-hidden="true" />
        <span className="floating-message-label" aria-hidden="true">
          Let’s talk
        </span>
      </a>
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
