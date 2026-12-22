import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../assets/icons/logo.png";
import PageContainer from "../components/PageContainer";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#project" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#06131a]/90 backdrop-blur-xl">
      <PageContainer className="flex h-16 items-center justify-between gap-6">
        <a className="flex shrink-0 items-center gap-3 text-white" href="#" aria-label="Onuma Eleanya home">
          <img src={logo} alt="" className="h-10 w-10 object-contain" />
          <span className="hidden text-sm font-semibold sm:inline">Eleanya Gift Onuma</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <a className="button-primary hidden items-center gap-1.5 px-4 py-2 text-sm sm:inline-flex" href="#contact">
            Contact <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <button
            ref={buttonRef}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
            type="button"
          >
            {isOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </PageContainer>

      {isOpen && (
        <div id="mobile-menu" ref={menuRef} className="border-t border-white/10 bg-[#06131a] lg:hidden">
          <PageContainer className="flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-cyan-300"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </PageContainer>
        </div>
      )}
    </header>
  );
}
