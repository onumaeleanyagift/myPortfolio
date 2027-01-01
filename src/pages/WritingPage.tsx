import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Cloud,
  Code2,
  FileText,
  GraduationCap,
  Layers3,
  LoaderCircle,
  Network,
  PenLine,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";
import { getWritingPosts, type WritingPost } from "../services/writing";

const MEDIUM_URL = "https://medium.com/@onumajnr";

function getCategoryIcon(category: string): LucideIcon {
  const normalized = category.toLowerCase();

  if (normalized.includes("cloud")) return Cloud;
  if (normalized.includes("distributed")) return Network;
  if (normalized.includes("security")) return ShieldCheck;
  if (normalized.includes("product")) return Workflow;
  if (normalized.includes("career")) return GraduationCap;
  if (normalized.includes("software")) return Code2;

  return BookOpen;
}

function formatDate(value: string | null) {
  if (!value) return "Date to be announced";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date to be announced";

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function PostCard({ post }: { post: WritingPost }) {
  const Icon = getCategoryIcon(post.category);
  const isPublished = post.status === "published";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0a1b25] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40">
      <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#102b3b] via-[#07151e] to-[#06131a]">
        {post.cover_image_url ? (
          <img
            src={post.cover_image_url}
            alt={`${post.title} cover`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <Icon
            aria-hidden="true"
            className="h-14 w-14 text-cyan-300/70"
            strokeWidth={1.3}
          />
        )}

        <span className="absolute left-4 top-4 rounded-full border border-cyan-200/25 bg-[#06131a]/85 px-3 py-1 text-xs font-semibold text-cyan-100">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
              isPublished
                ? "border-emerald-300/25 bg-emerald-400/10 text-emerald-300"
                : "border-cyan-300/25 bg-cyan-400/10 text-cyan-300"
            }`}
          >
            {isPublished ? "Published" : "Coming soon"}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold leading-snug text-white">
          {post.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-300">
          {post.description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {formatDate(post.published_at)}
            </span>

            <span>{post.reading_time_minutes} min read</span>
          </div>

          {isPublished && post.medium_url ? (
            <a
              href={post.medium_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-100"
            >
              Read on Medium
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          ) : (
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500">
              <PenLine aria-hidden="true" className="h-4 w-4" />
              In preparation
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function WritingPage() {
  const [posts, setPosts] = useState<WritingPost[]>([]);
  const [category, setCategory] = useState("All Posts");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      try {
        const records = await getWritingPosts();

        if (active) {
          setPosts(records);
        }
      } catch {
        if (active) {
          setError("Unable to load articles. Please try again later.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadPosts();

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => [
      "All Posts",
      ...Array.from(new Set(posts.map((post) => post.category))).sort(),
    ],
    [posts],
  );

  const filteredPosts = useMemo(
    () =>
      category === "All Posts"
        ? posts
        : posts.filter((post) => post.category === category),
    [posts, category],
  );

  const featured =
    filteredPosts.find(
      (post) => post.status === "published" && post.is_featured,
    ) ??
    filteredPosts.find((post) => post.status === "planned" && post.is_featured);

  const publishedPosts = filteredPosts.filter(
    (post) => post.status === "published" && post.id !== featured?.id,
  );

  const plannedPosts = filteredPosts.filter(
    (post) => post.status === "planned" && post.id !== featured?.id,
  );

  return (
    <>
      <PageIntro
        eyebrow="Writing"
        icon={BookOpen}
        visualIcons={[BookOpen, Code2, ShieldCheck, Layers3]}
        title={
          <>
            Ideas, lessons, and notes from my{" "}
            <span className="text-cyan-400">engineering journey.</span>
          </>
        }
        description="I write about software engineering, building products, cloud computing, distributed systems, cybersecurity, and lessons from my work, study, and projects."
      />

      <section className="border-b border-white/10 py-5">
        <PageContainer className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                category === item
                  ? "border-cyan-400 bg-cyan-400 text-[#041116]"
                  : "border-white/20 text-slate-200 hover:border-cyan-300 hover:text-cyan-200"
              }`}
            >
              {item}
            </button>
          ))}
        </PageContainer>
      </section>

      <section className="py-9 sm:py-12">
        <PageContainer>
          {loading ? (
            <div className="flex min-h-52 items-center justify-center gap-3 text-sm text-slate-400">
              <LoaderCircle className="h-5 w-5 animate-spin text-cyan-400" />
              Loading articles...
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-400/25 bg-red-500/10 p-6 text-sm text-red-300"
            >
              {error}
            </div>
          ) : (
            <>
              {featured && (
                <section className="mb-10">
                  <SectionHeading>
                    {featured.status === "published"
                      ? "Featured article"
                      : "Featured topic"}
                  </SectionHeading>

                  <article className="featured-writing relative mt-5 overflow-hidden rounded-2xl border border-cyan-200/30 bg-gradient-to-r from-[#102630] via-[#0a1b25] to-[#07131a] p-6 sm:p-8">
                    <div className="relative z-10 max-w-2xl">
                      <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                        {featured.category}
                      </span>

                      <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                        {featured.title}
                      </h2>

                      <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                        {featured.description}
                      </p>

                      <p className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays className="h-4 w-4" />
                          {formatDate(featured.published_at)}
                        </span>
                        <span>{featured.reading_time_minutes} min read</span>
                      </p>

                      {featured.status === "published" &&
                      featured.medium_url ? (
                        <a
                          href={featured.medium_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-300 bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#041116] transition hover:bg-cyan-300"
                        >
                          Read on Medium
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
                          <FileText className="h-4 w-4" />
                          Coming soon
                        </span>
                      )}
                    </div>

                    {featured.cover_image_url && (
                      <img
                        src={featured.cover_image_url}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-y-0 right-0 hidden h-full w-[40%] object-cover opacity-15 lg:block"
                      />
                    )}

                    <BookOpen
                      aria-hidden="true"
                      className="absolute -bottom-8 -right-4 h-56 w-56 text-cyan-300/10"
                      strokeWidth={0.8}
                    />
                  </article>
                </section>
              )}

              {publishedPosts.length > 0 && (
                <section className="mb-12">
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <SectionHeading>Published articles</SectionHeading>
                    <span className="text-sm text-slate-500">
                      {publishedPosts.length} articles
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {publishedPosts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                </section>
              )}

              {plannedPosts.length > 0 && (
                <section className="mb-12">
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <SectionHeading>Upcoming topics</SectionHeading>
                    <span className="text-sm text-slate-500">
                      {plannedPosts.length} planned
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {plannedPosts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                </section>
              )}

              {publishedPosts.length === 0 && plannedPosts.length === 0 && (
                <div className="rounded-2xl border border-dashed border-white/20 bg-[#0a1b25] px-6 py-16 text-center">
                  <BookOpen className="mx-auto mb-4 h-10 w-10 text-cyan-400/70" />
                  <h2 className="text-xl font-bold text-white">
                    {posts.length === 0
                      ? "No articles yet"
                      : "No articles in this category"}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                    {posts.length === 0
                      ? "Articles and upcoming topics will appear here as they are added."
                      : "Try selecting another category to see more writing."}
                  </p>
                </div>
              )}
            </>
          )}
        </PageContainer>
      </section>

      <section className="border-t border-white/10 py-10 sm:py-14">
        <PageContainer>
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-cyan-200/20 bg-gradient-to-r from-[#102630] to-[#07131a] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Follow my writing on Medium.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Follow along for articles, technical notes, and lessons from my
                engineering journey.
              </p>
            </div>

            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-300 bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#041116] transition hover:bg-cyan-300"
            >
              Visit Medium
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
