import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const Admin = () => {
  const [user, setUser] = useState(null);
  const [checkingUser, setCheckingUser] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
      setCheckingUser(false);
    };

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/oj-26-adm");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (checkingUser) {
    return (
      <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-[#1A1A1A] rounded-xl p-6"
        >
          <h1 className="text-2xl font-bold mb-6">Admin Login</h1>

          <div className="mb-4">
            <label className="block mb-2 text-sm">Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm">Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
              required
            />
          </div>

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#2DD4BF] px-4 py-3 font-semibold text-black hover:bg-[#5FE3D2]"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>

            <p className="text-gray-400 mt-2">Manage your portfolio content.</p>
          </div>

          <button
            onClick={handleLogout}
            className="border border-[#2DD4BF] text-[#2DD4BF] px-4 py-2 rounded-lg hover:bg-[#2DD4BF] hover:text-black"
          >
            Logout
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            to="/oj-26-adm/projects"
            className="bg-[#1A1A1A] rounded-xl p-8 hover:bg-[#202020] transition"
          >
            <h2 className="text-2xl font-semibold mb-2">Projects</h2>

            <p className="text-gray-400">
              Add, edit, and remove portfolio projects.
            </p>
          </Link>

          <Link
            to="/oj-26-adm/experience"
            className="bg-[#1A1A1A] rounded-xl p-8 hover:bg-[#202020] transition"
          >
            <h2 className="text-2xl font-semibold mb-2">Experience</h2>

            <p className="text-gray-400">
              Add, edit, and remove work experience.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Admin;