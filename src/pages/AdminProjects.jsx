import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  FolderKanban,
  Image,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";

import { supabase } from "../lib/supabase";
import {
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectAdmin";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";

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

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-[#06131a] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20";

const labelClass = "mb-2 block text-sm font-medium text-slate-300";

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      if (!supabase) {
        throw new Error("Supabase is not configured.");
      }

      const { data, error: fetchError } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true });

      if (fetchError) throw fetchError;

      setProjects(data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load projects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProject((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    const projectData = {
      title: project.title.trim(),
      description: project.description.trim(),
      image_url: project.image_url.trim() || null,
      github_url: project.github_url.trim() || null,
      live_url: project.live_url.trim() || null,
      technologies: project.technologies
        .split(",")
        .map((technology) => technology.trim())
        .filter(Boolean),
      status: project.status.trim() || null,
      sort_order: Number(project.sort_order) || 0,
    };

    try {
      if (editingId !== null) {
        await updateProject(editingId, projectData);
        setSuccess("Project updated successfully.");
      } else {
        await createProject(projectData);
        setSuccess("Project added successfully.");
      }

      setProject(emptyProject);
      setEditingId(null);

      await loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save project.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    setProject({
      title: item.title ?? "",
      description: item.description ?? "",
      image_url: item.image_url ?? "",
      github_url: item.github_url ?? "",
      live_url: item.live_url ?? "",
      technologies: item.technologies?.join(", ") ?? "",
      status: item.status ?? "",
      sort_order: item.sort_order ?? 0,
    });

    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?",
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteProject(id);
      setSuccess("Project deleted successfully.");
      await loadProjects();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete project.",
      );
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setProject(emptyProject);
    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen bg-[#020c12] text-white">
      <PageIntro
        eyebrow="Administration"
        icon={FolderKanban}
        visualIcons={[Code2, FolderKanban, Image]}
        title={
          <>
            Manage your <span className="text-cyan-400">projects.</span>
          </>
        }
        description="Add projects, update existing work, manage images, and control how your portfolio displays your projects."
      />

      <section className="py-8 sm:py-12">
        <PageContainer>
          <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-cyan-200/20 bg-[#0a1b25] p-4">
              <FolderKanban className="mb-3 h-6 w-6 text-cyan-400" />
              <p className="text-2xl font-bold text-white">{projects.length}</p>
              <p className="mt-1 text-xs text-slate-400">Total projects</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0a1b25] p-4">
              <Code2 className="mb-3 h-6 w-6 text-cyan-400" />
              <p className="text-2xl font-bold text-white">
                {
                  projects.filter((item) =>
                    /development/i.test(item.status ?? ""),
                  ).length
                }
              </p>
              <p className="mt-1 text-xs text-slate-400">In development</p>
            </div>

            <div className="col-span-2 rounded-2xl border border-white/10 bg-[#0a1b25] p-4 sm:col-span-1">
              <Image className="mb-3 h-6 w-6 text-cyan-400" />
              <p className="text-2xl font-bold text-white">
                {projects.filter((item) => item.image_url).length}
              </p>
              <p className="mt-1 text-xs text-slate-400">With images</p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mb-6 rounded-xl border border-cyan-300/25 bg-cyan-400/10 p-4 text-sm text-cyan-200"
            >
              {success}
            </div>
          )}

          <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <section className="rounded-2xl border border-cyan-200/20 bg-[#0a1b25] p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    Project editor
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-white">
                    {editingId !== null ? "Edit project" : "Add new project"}
                  </h2>
                </div>

                {editingId !== null && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="project-title" className={labelClass}>
                    Project title
                  </label>
                  <input
                    id="project-title"
                    name="title"
                    value={project.title}
                    onChange={handleChange}
                    placeholder="Enter project title"
                    className={fieldClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="project-description" className={labelClass}>
                    Description
                  </label>
                  <textarea
                    id="project-description"
                    name="description"
                    value={project.description}
                    onChange={handleChange}
                    placeholder="Describe what the project does..."
                    rows={5}
                    className={`${fieldClass} resize-y`}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="project-image" className={labelClass}>
                    Project image URL
                  </label>
                  <input
                    id="project-image"
                    name="image_url"
                    value={project.image_url}
                    onChange={handleChange}
                    placeholder="https://..."
                    className={fieldClass}
                  />
                  {project.image_url && (
                    <img
                      src={project.image_url}
                      alt="Project preview"
                      className="mt-3 h-36 w-full rounded-xl border border-white/10 object-cover object-top"
                    />
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="project-github" className={labelClass}>
                      GitHub URL
                    </label>
                    <input
                      id="project-github"
                      name="github_url"
                      value={project.github_url}
                      onChange={handleChange}
                      placeholder="https://github.com/..."
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="project-live" className={labelClass}>
                      Live project URL
                    </label>
                    <input
                      id="project-live"
                      name="live_url"
                      value={project.live_url}
                      onChange={handleChange}
                      placeholder="https://..."
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="project-technologies" className={labelClass}>
                    Technologies
                  </label>
                  <input
                    id="project-technologies"
                    name="technologies"
                    value={project.technologies}
                    onChange={handleChange}
                    placeholder="React, TypeScript, Supabase"
                    className={fieldClass}
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Separate each technology with a comma.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="project-status" className={labelClass}>
                      Project status
                    </label>
                    <input
                      id="project-status"
                      name="status"
                      value={project.status}
                      onChange={handleChange}
                      placeholder="In Development"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="project-order" className={labelClass}>
                      Display order
                    </label>
                    <input
                      id="project-order"
                      name="sort_order"
                      type="number"
                      value={project.sort_order}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-cyan-300 bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#041116] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      "Saving..."
                    ) : editingId !== null ? (
                      <>
                        <Save className="h-4 w-4" />
                        Update project
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Add project
                      </>
                    )}
                  </button>

                  {editingId !== null && (
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-white/30 hover:text-white"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section>
              <div className="mb-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    Portfolio content
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Your projects
                  </h2>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-400">
                  {projects.length} records
                </span>
              </div>

              {loading ? (
                <div className="rounded-2xl border border-white/10 bg-[#0a1b25] p-10 text-center text-sm text-slate-400">
                  Loading projects...
                </div>
              ) : projects.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/20 bg-[#0a1b25] p-10 text-center">
                  <FolderKanban className="mx-auto mb-3 h-9 w-9 text-slate-500" />
                  <p className="font-semibold text-white">No projects found</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Add your first project using the form.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {projects.map((item) => (
                    <article
                      key={item.id}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1b25] transition hover:border-cyan-300/30"
                    >
                      <div className="flex flex-col gap-4 p-5 sm:flex-row">
                        <div className="flex h-24 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#06131a] sm:w-28">
                          {item.image_url ? (
                            <img
                              src={item.image_url}
                              alt={`${item.title} preview`}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Code2 className="h-9 w-9 text-cyan-400/70" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <h3 className="text-lg font-bold text-white">
                              {item.title}
                            </h3>

                            {item.status && (
                              <span className="rounded-full border border-amber-300/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                                {item.status}
                              </span>
                            )}
                          </div>

                          <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-400">
                            {item.description}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {(item.technologies ?? []).map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                            <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                              <span>Order: {item.sort_order ?? 0}</span>
                              {item.live_url && (
                                <a
                                  href={item.live_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-100"
                                >
                                  Live site
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              )}
                            </div>

                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/30 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                Edit
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/30 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-400/10"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
