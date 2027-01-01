import { supabase } from "../lib/supabase";

export type WritingStatus = "planned" | "draft" | "published";

export type WritingPost = {
  id: string;
  title: string;
  category: string;
  description: string;
  cover_image_url: string | null;
  medium_url: string | null;
  status: WritingStatus;
  published_at: string | null;
  reading_time_minutes: number;
  sort_order: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type WritingPostInput = {
  title: string;
  category: string;
  description: string;
  cover_image_url?: string | null;
  medium_url?: string | null;
  status: WritingStatus;
  published_at?: string | null;
  reading_time_minutes: number;
  sort_order: number;
  is_featured: boolean;
};

export async function getWritingPosts(): Promise<WritingPost[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("writing_posts")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false });

  if (error) throw error;

  return (data ?? []) as WritingPost[];
}

export async function createWritingPost(
  post: WritingPostInput,
): Promise<WritingPost> {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase
    .from("writing_posts")
    .insert([post])
    .select("*")
    .single();

  if (error) throw error;

  return data as WritingPost;
}

export async function updateWritingPost(
  id: string,
  post: Partial<WritingPostInput>,
): Promise<WritingPost> {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase
    .from("writing_posts")
    .update(post)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  return data as WritingPost;
}

export async function deleteWritingPost(id: string): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { error } = await supabase.from("writing_posts").delete().eq("id", id);

  if (error) throw error;
}
