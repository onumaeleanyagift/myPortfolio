import { supabase } from "../lib/supabase";

type ProjectPayload = {
  title: string;
  description: string;
  image_url?: string | null;
  github_url?: string | null;
  live_url?: string | null;
  technologies?: string[] | null;
  status?: string | null;
  sort_order?: number;
};

function requireSupabase() {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Admin operations are unavailable.",
    );
  }

  return supabase;
}

export async function createProject(project: ProjectPayload) {
  const client = requireSupabase();

  const { data, error } = await client
    .from("projects")
    .insert([project])
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateProject(
  id: string | number,
  project: Partial<ProjectPayload>,
) {
  const client = requireSupabase();

  const { data, error } = await client
    .from("projects")
    .update(project)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteProject(id: string | number) {
  const client = requireSupabase();

  const { error } = await client.from("projects").delete().eq("id", id);

  if (error) throw error;
}
