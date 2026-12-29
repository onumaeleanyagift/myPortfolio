import { supabase } from "../lib/supabase";

type ExperiencePayload = {
  company: string;
  role: string;
  location?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  description?: string[] | string | null;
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

export async function createExperience(experience: ExperiencePayload) {
  const client = requireSupabase();

  const { data, error } = await client
    .from("experience")
    .insert([experience])
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateExperience(
  id: string | number,
  experience: Partial<ExperiencePayload>,
) {
  const client = requireSupabase();

  const { data, error } = await client
    .from("experience")
    .update(experience)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteExperience(id: string | number) {
  const client = requireSupabase();

  const { error } = await client.from("experience").delete().eq("id", id);

  if (error) throw error;
}
