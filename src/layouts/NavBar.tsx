import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import portrait from "../assets/images/Onuma-Hoodie-Cutout.png";
import PageContainer from "../components/PageContainer";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "Research", to: "/research" },
  { label: "Writing", to: "/writing" },
  { label: "Education", to: "/education" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const location = useLocation();
  const [showBrandName, setShowBrandName] = useState(
    () => window.location.pathname !== "/" || window.scrollY > 40,
  );
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const light = window.localStorage.getItem("portfolio-theme") === "light";
    setIsLight(light);
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setShowBrandName(true);
      return;
    }

    const heroHeading = document.querySelector(".home-hero h1");
    const header = document.querySelector(".site-header");

    if (!heroHeading || !header) {
      setShowBrandName(true);
      return;
    }

    const updateBrandVisibility = () => {
      const headingBottom = heroHeading.getBoundingClientRect().bottom;
      const headerBottom = header.getBoundingClientRect().bottom;

      setShowBrandName(headingBottom <= headerBottom);
    };

    updateBrandVisibility();

    window.addEventListener("scroll", updateBrandVisibility, { passive: true });
    window.addEventListener("resize", updateBrandVisibility);

    return () => {
      window.removeEventListener("scroll", updateBrandVisibility);
      window.removeEventListener("resize", updateBrandVisibility);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !menuRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      )
        setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    document.documentElement.dataset.theme = nextLight ? "light" : "dark";
    window.localStorage.setItem(
      "portfolio-theme",
      nextLight ? "light" : "dark",
    );
  };

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06131a]/90 backdrop-blur-xl">
      <PageContainer className="flex h-16 items-center gap-5">
        <NavLink
          className="flex shrink-0 items-center gap-2.5 text-white"
          to="/"
          aria-label="Eleanya Onuma home"
        >
          <span className="nav-avatar h-9 w-9 overflow-hidden rounded-full border border-cyan-300/60 bg-[#0a1b25] shadow-[0_0_16px_rgba(34,211,238,.15)]">
            <img className="h-full w-full object-cover" src={portrait} alt="" />
          </span>
          {showBrandName && (
            <span className="whitespace-nowrap text-sm font-semibold">
              Eleanya Onuma
              <span className="site-brand-dot text-cyan-400">.</span>
            </span>
          )}
        </NavLink>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-5"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                `nav-link whitespace-nowrap ${isActive ? "nav-link-active" : ""}`
              }
              to={item.to}
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            aria-label={
              isLight ? "Switch to dark theme" : "Switch to light theme"
            }
            aria-pressed={isLight}
            className="theme-toggle inline-flex h-9 w-12 items-center justify-center gap-1 rounded-full border border-white/20 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
            onClick={toggleTheme}
            type="button"
          >
            <Sun aria-hidden="true" className="h-4 w-4" />
            <Moon aria-hidden="true" className="h-3 w-3" />
          </button>
          <NavLink
            className="button-primary hidden items-center gap-1.5 px-4 py-2 text-sm sm:inline-flex"
            to="/contact"
          >
            Contact <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </NavLink>
          <button
            ref={buttonRef}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
            type="button"
          >
            {isOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </PageContainer>
      {isOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="site-header border-t border-white/10 bg-[#06131a] lg:hidden"
        >
          <PageContainer className="flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm font-medium ${isActive ? "text-cyan-300" : "text-slate-200 hover:text-cyan-300"}`
                }
                end={item.to === "/"}
                to={item.to}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 hover:text-cyan-300"
              to="/contact"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </NavLink>
          </PageContainer>
        </div>
      )}
    </header>
  );
}
