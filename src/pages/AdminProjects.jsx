import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import {
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectAdmin";

const emptyProject = {
  title: "",
  description: "",
  image_url: "",
  github_url: "",
  live_url: "",
  technologies: "",
  status: "",
  sort_order: 0,
};

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProjects = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setProjects(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProject((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const projectData = {
      title: project.title,
      description: project.description,
      image_url: project.image_url || null,
      github_url: project.github_url || null,
      live_url: project.live_url || null,
      technologies: project.technologies
        .split(",")
        .map((technology) => technology.trim())
        .filter(Boolean),
      status: project.status || null,
      sort_order: Number(project.sort_order) || 0,
    };

    try {
      if (editingId) {
        await updateProject(editingId, projectData);
      } else {
        await createProject(projectData);
      }

      setProject(emptyProject);
      setEditingId(null);

      await loadProjects();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    setProject({
      title: item.title || "",
      description: item.description || "",
      image_url: item.image_url || "",
      github_url: item.github_url || "",
      live_url: item.live_url || "",
      technologies: item.technologies?.join(", ") || "",
      status: item.status || "",
      sort_order: item.sort_order || 0,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?",
    );

    if (!confirmed) return;

    try {
      await deleteProject(id);
      await loadProjects();
    } catch (error) {
      setError(error.message);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setProject(emptyProject);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">

      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mt-3">Manage Projects</h1>
            </div>
          </div>

          {error && (
            <div className="mb-6 rounded-lg bg-red-900/30 border border-red-500/40 p-4 text-red-300">
              {error}
            </div>
          )}

          <section className="bg-[#1A1A1A] rounded-xl p-6 mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">
                {editingId ? "Edit Project" : "Add Project"}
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
                  name="title"
                  value={project.title}
                  onChange={handleChange}
                  placeholder="Project title"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                  required
                />

                <input
                  name="image_url"
                  value={project.image_url}
                  onChange={handleChange}
                  placeholder="Image URL"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />

                <input
                  name="github_url"
                  value={project.github_url}
                  onChange={handleChange}
                  placeholder="GitHub URL"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />

                <input
                  name="live_url"
                  value={project.live_url}
                  onChange={handleChange}
                  placeholder="Live URL"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />

                <input
                  name="technologies"
                  value={project.technologies}
                  onChange={handleChange}
                  placeholder="React, TypeScript, Supabase"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />

                <input
                  name="status"
                  value={project.status}
                  onChange={handleChange}
                  placeholder="In Development"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />

                <input
                  name="sort_order"
                  type="number"
                  value={project.sort_order}
                  onChange={handleChange}
                  placeholder="Sort order"
                  className="w-full rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                />
              </div>

              <textarea
                name="description"
                value={project.description}
                onChange={handleChange}
                placeholder="Project description"
                rows="5"
                className="w-full mt-4 rounded-lg bg-[#252525] border border-gray-700 px-4 py-3 text-white outline-none focus:border-[#2DD4BF]"
                required
              />

              <button
                type="submit"
                className="mt-4 rounded-lg bg-[#2DD4BF] px-6 py-3 font-semibold text-black hover:bg-[#5FE3D2]"
              >
                {editingId ? "Update Project" : "Add Project"}
              </button>
            </form>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">Projects</h2>

            {loading ? (
              <p className="text-gray-400">Loading projects...</p>
            ) : projects.length === 0 ? (
              <p className="text-gray-400">No projects found.</p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {projects.map((item) => (
                  <div key={item.id} className="bg-[#1A1A1A] rounded-xl p-6">
                    <h3 className="text-xl font-semibold">{item.title}</h3>

                    {item.status && (
                      <p className="text-red-400 italic mt-1">{item.status}</p>
                    )}

                    <p className="text-gray-400 mt-3">{item.description}</p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.technologies?.map((technology) => (
                        <span
                          key={technology}
                          className="bg-[#252525] text-sm rounded-full px-3 py-1 text-gray-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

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

export default AdminProjects;
