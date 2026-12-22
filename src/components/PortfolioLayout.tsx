import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavBar from "../layouts/NavBar";
import PageContainer from "./PageContainer";

export default function PortfolioLayout() {
  const location = useLocation();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>(".portfolio-main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    const observeSections = () => {
      main.querySelectorAll<HTMLElement>("section:not(.scroll-reveal)").forEach((section) => {
        section.classList.add("scroll-reveal");
        observer.observe(section);
      });
    };

    observeSections();
    const mutations = new MutationObserver(observeSections);
    mutations.observe(main, { childList: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [location.pathname]);

  return (
    <>
      <NavBar />
      <main className="portfolio-main min-h-screen"><Outlet /></main>
      <footer className="border-t border-white/10 bg-[#041017] py-6">
        <PageContainer className="flex justify-center text-center">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} · All rights reserved.</p>
        </PageContainer>
      </footer>
    </>
  );
}
