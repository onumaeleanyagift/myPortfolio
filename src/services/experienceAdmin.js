import { supabase } from "../lib/supabase";

export async function createExperience(experience) {
  const { data, error } = await supabase
    .from("experience")
    .insert([experience])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function updateExperience(id, experience) {
  const { data, error } = await supabase
    .from("experience")
    .update(experience)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function deleteExperience(id) {
  const { error } = await supabase.from("experience").delete().eq("id", id);

  if (error) {
    throw error;
  }
}
