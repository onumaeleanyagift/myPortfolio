import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import {
  createExperience,
  updateExperience,
  deleteExperience,
} from "../services/experienceAdmin";

const emptyExperience = {
  company: "",
  role: "",
  location: "",
  start_date: "",
  end_date: "",
  description: "",
  sort_order: 0,
};

const AdminExperience = () => {
  const [experience, setExperience] = useState([]);
  const [experienceItem, setExperienceItem] = useState(emptyExperience);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadExperience = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("experience")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setExperience(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadExperience();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setExperienceItem((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const experienceData = {
      company: experienceItem.company,
      role: experienceItem.role,
      location: experienceItem.location,
      start_date: experienceItem.start_date || null,
      end_date: experienceItem.end_date || null,
      description: experienceItem.description
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      sort_order: Number(experienceItem.sort_order) || 0,
    };

    try {
      if (editingId) {
        await updateExperience(editingId, experienceData);
      } else {
        await createExperience(experienceData);
      }

      setExperienceItem(emptyExperience);
      setEditingId(null);

      await loadExperience();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    setExperienceItem({
      company: item.company || "",
      role: item.role || "",
      location: item.location || "",
      start_date: item.start_date || "",
      end_date: item.end_date || "",
      description: item.description?.join("\n") || "",
      sort_order: item.sort_order || 0,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this experience?",
    );

    if (!confirmed) return;

    try {
      await deleteExperience(id);
      await loadExperience();
    } catch (error) {
      setError(error.message);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setExperienceItem(emptyExperience);
  };

  const formatDate = (date) => {
    if (!date) return "Present";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">

      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mt-3">Manage Experience</h1>
          </div>

          {error && (
            <div className="mb-6 rounded-lg bg-red-900/30 border border-red-500/40 p-4 text-red-300">
              {error}
            </div>
          )}

          <section className="bg-[#1A1A1A] rounded-xl p-6 mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">
                {editingId ? "Edit Experience" : "Add Experience"}
              </h2>

              {editingId && (
                <button
                  onClick={cancelEdit}
                  className="text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  name="company"
                  value={experienceItem.company}
                  onChange={handleChange}
                  placeholder="Company"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                  required
                />

                <input
                  name="role"
                  value={experienceItem.role}
                  onChange={handleChange}
                  placeholder="Role"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                  required
                />

                <input
                  name="location"
                  value={experienceItem.location}
                  onChange={handleChange}
                  placeholder="Location"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />

                <input
                  name="sort_order"
                  type="number"
                  value={experienceItem.sort_order}
                  onChange={handleChange}
                  placeholder="Sort order"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Start date
                  </label>

                  <input
                    name="start_date"
                    type="date"
                    value={experienceItem.start_date}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    End date
                  </label>

                  <input
                    name="end_date"
                    type="date"
                    value={experienceItem.end_date}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                  />
                </div>
              </div>

              <textarea
                name="description"
                value={experienceItem.description}
                onChange={handleChange}
                placeholder={`Enter each responsibility on a new line.

Developed responsive and reusable UI components using HTML, CSS3, and JavaScript.
Built frontend features from design specifications while maintaining consistent application structure.
Identified and fixed UI and functional bugs before release.`}
                rows="8"
                className="w-full mt-4 rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                required
              />

              <button
                type="submit"
                className="mt-4 rounded-lg bg-[#2DD4BF] px-6 py-3 font-semibold text-black hover:bg-[#5FE3D2]"
              >
                {editingId ? "Update Experience" : "Add Experience"}
              </button>
            </form>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">Experience</h2>

            {loading ? (
              <p className="text-gray-400">Loading experience...</p>
            ) : experience.length === 0 ? (
              <p className="text-gray-400">No experience found.</p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {experience.map((item) => (
                  <div key={item.id} className="bg-[#1A1A1A] rounded-xl p-6">
                    <h3 className="text-xl font-semibold">{item.role}</h3>

                    <p className="text-[#2DD4BF] font-medium mt-1">
                      {item.company}
                    </p>

                    {item.location && (
                      <p className="text-gray-400 text-sm mt-1">
                        {item.location}
                      </p>
                    )}

                    <p className="text-gray-400 text-sm mt-2">
                      {formatDate(item.start_date)} -{" "}
                      {formatDate(item.end_date)}
                    </p>

                    <ul className="mt-4 space-y-2 text-gray-300">
                      {item.description?.map((point, index) => (
                        <li key={index}>- {point}</li>
                      ))}
                    </ul>

                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => handleEdit(item)}
                        className="border border-[#2DD4BF] text-[#2DD4BF] px-4 py-2 rounded-lg hover:bg-[#2DD4BF] hover:text-black"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="border border-red-500 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdminExperience;
