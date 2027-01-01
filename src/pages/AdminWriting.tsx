import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  FileText,
  Image,
  Pencil,
  Plus,
  Save,
  Send,
  Trash2,
  X,
} from "lucide-react";

import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import {
  createWritingPost,
  deleteWritingPost,
  getWritingPosts,
  updateWritingPost,
} from "../services/writing";
import type {
  WritingPost,
  WritingPostInput,
  WritingStatus,
} from "../services/writing";

type WritingForm = {
  title: string;
  category: string;
  description: string;
  cover_image_url: string;
  medium_url: string;
  status: WritingStatus;
  published_at: string;
  reading_time_minutes: string;
  sort_order: string;
  is_featured: boolean;
};

const emptyPost: WritingForm = {
  title: "",
  category: "Software Engineering",
  description: "",
  cover_image_url: "",
  medium_url: "",
  status: "planned",
  published_at: "",
  reading_time_minutes: "5",
  sort_order: "0",
  is_featured: false,
};

const categories = [
  "Software Engineering",
  "Cloud & Systems",
  "Distributed Systems",
  "Security",
  "Product & Building",
  "Career & Learning",
  "Other",
];

const statuses: { value: WritingStatus; label: string }[] = [
  { value: "planned", label: "Planned" },
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
];

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-[#06131a] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20";

const labelClass = "mb-2 block text-sm font-medium text-slate-300";

function toLocalDateTime(value: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);

  return localDate.toISOString().slice(0, 16);
}

function formatDate(value: string | null) {
  if (!value) return "Not published";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusClass(status: WritingStatus) {
  switch (status) {
    case "published":
      return "border-emerald-300/25 bg-emerald-400/10 text-emerald-300";
    case "draft":
      return "border-amber-300/25 bg-amber-400/10 text-amber-300";
    default:
      return "border-cyan-300/25 bg-cyan-400/10 text-cyan-300";
  }
}

function toWritingForm(post: WritingPost): WritingForm {
  return {
    title: post.title,
    category: post.category,
    description: post.description,
    cover_image_url: post.cover_image_url ?? "",
    medium_url: post.medium_url ?? "",
    status: post.status,
    published_at: toLocalDateTime(post.published_at),
    reading_time_minutes: String(post.reading_time_minutes),
    sort_order: String(post.sort_order),
    is_featured: post.is_featured,
  };
}

export default function AdminWriting() {
  const [posts, setPosts] = useState<WritingPost[]>([]);
  const [post, setPost] = useState<WritingForm>(emptyPost);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const records = await getWritingPosts();
      setPosts(records);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load articles.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setPost((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleFeaturedChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPost((current) => ({
      ...current,
      is_featured: event.target.checked,
    }));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setPost(emptyPost);
    setError("");
    setSuccess("");
  };

  const handleEdit = (item: WritingPost) => {
    setEditingId(item.id);
    setPost(toWritingForm(item));
    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const mediumUrl = post.medium_url.trim();
    const coverUrl = post.cover_image_url.trim();

    if (post.status === "published" && !mediumUrl) {
      setError("A Medium article URL is required for published articles.");
      return;
    }

    const dateValue = post.published_at ? new Date(post.published_at) : null;

    if (dateValue && Number.isNaN(dateValue.getTime())) {
      setError("Please provide a valid publication date.");
      return;
    }

    const validUrl = (value: string) => {
      if (!value) return true;

      try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:";
      } catch {
        return false;
      }
    };

    if (!validUrl(mediumUrl) || !validUrl(coverUrl)) {
      setError("Please provide valid HTTP or HTTPS URLs.");
      return;
    }

    if (
      post.status === "published" &&
      !/medium\.com$/i.test(new URL(mediumUrl).hostname) &&
      !/\.medium\.com$/i.test(new URL(mediumUrl).hostname)
    ) {
      setError("Please provide a valid Medium article URL.");
      return;
    }

    const payload: WritingPostInput = {
      title: post.title.trim(),
      category: post.category,
      description: post.description.trim(),
      cover_image_url: coverUrl || null,
      medium_url: mediumUrl || null,
      status: post.status,
      published_at: dateValue ? dateValue.toISOString() : null,
      reading_time_minutes: Math.max(1, Number(post.reading_time_minutes) || 5),
      sort_order: Number(post.sort_order) || 0,
      is_featured: post.is_featured,
    };

    setSaving(true);

    try {
      if (editingId) {
        await updateWritingPost(editingId, payload);
        setSuccess("Article updated successfully.");
      } else {
        await createWritingPost(payload);
        setSuccess("Article added successfully.");
      }

      setPost(emptyPost);
      setEditingId(null);

      await loadPosts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save article.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this article?",
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteWritingPost(id);
      setSuccess("Article deleted successfully.");

      if (editingId === id) cancelEdit();

      await loadPosts();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete article.",
      );
    }
  };

  const publishedCount = posts.filter(
    (item) => item.status === "published",
  ).length;

  const draftCount = posts.filter((item) => item.status === "draft").length;

  const plannedCount = posts.filter((item) => item.status === "planned").length;

  return (
    <div className="min-h-screen bg-[#020c12] text-white">
      <PageIntro
        eyebrow="Administration"
        icon={BookOpen}
        visualIcons={[BookOpen, FileText, Send, Pencil]}
        title={
          <>
            Manage your <span className="text-cyan-400">writing.</span>
          </>
        }
        description="Plan articles, manage drafts, and publish links to your Medium stories."
      />

      <section className="py-8 sm:py-12">
        <PageContainer>
          <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-cyan-200/20 bg-[#0a1b25] p-4">
              <BookOpen className="mb-3 h-6 w-6 text-cyan-400" />
              <p className="text-2xl font-bold text-white">{posts.length}</p>
              <p className="mt-1 text-xs text-slate-400">Total articles</p>
            </div>

            <div className="rounded-2xl border border-emerald-300/20 bg-[#0a1b25] p-4">
              <Send className="mb-3 h-6 w-6 text-emerald-300" />
              <p className="text-2xl font-bold text-white">{publishedCount}</p>
              <p className="mt-1 text-xs text-slate-400">Published</p>
            </div>

            <div className="rounded-2xl border border-amber-300/20 bg-[#0a1b25] p-4">
              <FileText className="mb-3 h-6 w-6 text-amber-300" />
              <p className="text-2xl font-bold text-white">{draftCount}</p>
              <p className="mt-1 text-xs text-slate-400">Drafts</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0a1b25] p-4">
              <CalendarDays className="mb-3 h-6 w-6 text-cyan-300" />
              <p className="text-2xl font-bold text-white">{plannedCount}</p>
              <p className="mt-1 text-xs text-slate-400">Planned</p>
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
                    Article editor
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-white">
                    {editingId ? "Edit article" : "Add new article"}
                  </h2>
                </div>

                {editingId && (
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
                  <label htmlFor="writing-title" className={labelClass}>
                    Article title
                  </label>
                  <input
                    id="writing-title"
                    name="title"
                    value={post.title}
                    onChange={handleChange}
                    placeholder="Enter article title"
                    className={fieldClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="writing-category" className={labelClass}>
                    Category
                  </label>
                  <select
                    id="writing-category"
                    name="category"
                    value={post.category}
                    onChange={handleChange}
                    className={fieldClass}
                    required
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="writing-description" className={labelClass}>
                    Article description
                  </label>
                  <textarea
                    id="writing-description"
                    name="description"
                    value={post.description}
                    onChange={handleChange}
                    placeholder="Write a short summary of the article..."
                    rows={4}
                    className={`${fieldClass} resize-y`}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="writing-cover" className={labelClass}>
                    Cover image URL
                  </label>
                  <input
                    id="writing-cover"
                    name="cover_image_url"
                    type="url"
                    value={post.cover_image_url}
                    onChange={handleChange}
                    placeholder="https://..."
                    className={fieldClass}
                  />

                  {post.cover_image_url && (
                    <img
                      src={post.cover_image_url}
                      alt="Article cover preview"
                      className="mt-3 h-36 w-full rounded-xl border border-white/10 object-cover"
                    />
                  )}
                </div>

                <div>
                  <label htmlFor="writing-medium-url" className={labelClass}>
                    Medium article URL
                  </label>
                  <input
                    id="writing-medium-url"
                    name="medium_url"
                    type="url"
                    value={post.medium_url}
                    onChange={handleChange}
                    placeholder="https://medium.com/@username/article..."
                    className={fieldClass}
                    required={post.status === "published"}
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Required when the article status is Published.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="writing-status" className={labelClass}>
                      Publication status
                    </label>
                    <select
                      id="writing-status"
                      name="status"
                      value={post.status}
                      onChange={handleChange}
                      className={fieldClass}
                    >
                      {statuses.map((status) => (
                        <option key={status.value} value={status.value}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="writing-published-at"
                      className={labelClass}
                    >
                      Publication date
                    </label>
                    <input
                      id="writing-published-at"
                      name="published_at"
                      type="datetime-local"
                      value={post.published_at}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="writing-reading-time"
                      className={labelClass}
                    >
                      Reading time (minutes)
                    </label>
                    <input
                      id="writing-reading-time"
                      name="reading_time_minutes"
                      type="number"
                      min="1"
                      value={post.reading_time_minutes}
                      onChange={handleChange}
                      className={fieldClass}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="writing-order" className={labelClass}>
                      Display order
                    </label>
                    <input
                      id="writing-order"
                      name="sort_order"
                      type="number"
                      value={post.sort_order}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#06131a] p-4">
                  <input
                    type="checkbox"
                    checked={post.is_featured}
                    onChange={handleFeaturedChange}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-white">
                      Feature this article
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      Display this article prominently on the Writing page.
                    </span>
                  </span>
                </label>

                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-cyan-300 bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#041116] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      "Saving..."
                    ) : editingId ? (
                      <>
                        <Save className="h-4 w-4" />
                        Update article
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Add article
                      </>
                    )}
                  </button>

                  {editingId && (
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
                    Content library
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Your articles
                  </h2>
                </div>

                <span className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-400">
                  {posts.length} records
                </span>
              </div>

              {loading ? (
                <div className="rounded-2xl border border-white/10 bg-[#0a1b25] p-10 text-center text-sm text-slate-400">
                  Loading articles...
                </div>
              ) : posts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/20 bg-[#0a1b25] p-10 text-center">
                  <BookOpen className="mx-auto mb-3 h-9 w-9 text-slate-500" />
                  <p className="font-semibold text-white">No articles found</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Add your first article using the form.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {posts.map((item) => (
                    <article
                      key={item.id}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1b25] transition hover:border-cyan-300/30"
                    >
                      <div className="flex flex-col gap-4 p-5 sm:flex-row">
                        <div className="flex h-24 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#06131a] sm:w-28">
                          {item.cover_image_url ? (
                            <img
                              src={item.cover_image_url}
                              alt={`${item.title} cover`}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <BookOpen className="h-9 w-9 text-cyan-400/70" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <h3 className="text-lg font-bold text-white">
                              {item.title}
                            </h3>

                            <span
                              className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${getStatusClass(
                                item.status,
                              )}`}
                            >
                              {item.status}
                            </span>
                          </div>

                          <p className="mt-2 text-xs font-medium text-cyan-300">
                            {item.category}
                          </p>

                          <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-400">
                            {item.description}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                            <span>{item.reading_time_minutes} min read</span>
                            <span>{formatDate(item.published_at)}</span>
                            <span>Order: {item.sort_order}</span>
                            {item.is_featured && (
                              <span className="text-cyan-300">Featured</span>
                            )}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                            {item.medium_url ? (
                              <a
                                href={item.medium_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-100"
                              >
                                View on Medium
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : (
                              <span className="text-xs text-slate-500">
                                Not yet published
                              </span>
                            )}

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
