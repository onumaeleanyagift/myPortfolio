import { supabase } from "../lib/supabase";
import { fallbackProjects } from "../data/fallbackData";

export async function getProjects() {
  if (!supabase) {
    return fallbackProjects;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Supabase projects error:", error);
    return fallbackProjects;
  }

  return data ?? fallbackProjects;
}
