import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  BriefcaseBusiness,
  PenLine,
  LogOut,
} from "lucide-react";
import { supabase } from "../lib/supabase";

const navItems = [
  { label: "Dashboard", to: "/oj-26-adm", icon: LayoutDashboard, end: true },
  { label: "Projects", to: "/oj-26-adm/projects", icon: FolderKanban },
  { label: "Experience", to: "/oj-26-adm/experience", icon: BriefcaseBusiness },
  { label: "Writing", to: "/oj-26-adm/writing", icon: PenLine },
];

export default function AdminNav() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (!supabase) {
      navigate("/oj-26-adm", { replace: true });
      return;
    }

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error);
      return;
    }

    navigate("/oj-26-adm", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06131a]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <NavLink
          to="/oj-26-adm"
          className="text-xl font-bold tracking-tight text-white"
        >
          Admin<span className="text-cyan-400">.</span>
        </NavLink>

        <nav
          aria-label="Admin navigation"
          className="flex flex-wrap items-center gap-1.5"
        >
          {navItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition sm:px-4 ${
                  isActive
                    ? "border border-cyan-300/30 bg-cyan-400/10 text-cyan-300"
                    : "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              {label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-red-400/20 px-3 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-400/10 sm:px-4"
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
