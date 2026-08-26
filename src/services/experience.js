import { supabase } from "../lib/supabase";

export async function getExperience() {
  const { data, error } = await supabase
    .from("experience")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    throw error;
  }

  return data || [];
}