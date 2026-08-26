import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const AdminNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/oj-26-adm");
  };

  const linkClass = (path) => {
    const active = location.pathname === path;

    return `px-4 py-2 rounded-lg text-sm font-medium transition ${
      active
        ? "bg-[#2DD4BF] text-black"
        : "text-gray-300 hover:bg-[#252525] hover:text-white"
    }`;
  };

  return (
    <nav className="bg-[#1A1A1A] border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to="/oj-26-adm" className="text-xl font-bold text-white">
          Admin
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link to="/oj-26-adm" className={linkClass("/admin")}>
            Dashboard
          </Link>

          <Link
            to="/oj-26-adm/projects"
            className={linkClass("/admin/projects")}
          >
            Projects
          </Link>

          <Link
            to="/oj-26-adm/experience"
            className={linkClass("/admin/experience")}
          >
            Experience
          </Link>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNav;