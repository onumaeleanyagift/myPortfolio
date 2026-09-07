import { supabase } from "../lib/supabase";
import { fallbackExperience } from "../data/fallbackData";

export async function getExperience() {
  const { data, error } = await supabase
    .from("experience")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Supabase experience error:", error);
    return fallbackExperience;
  }

  return data?.length ? data : fallbackExperience;
}