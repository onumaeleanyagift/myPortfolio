export interface Project {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  github_url: string | null;
  live_url: string | null;
  technologies: string[];
  status: string | null;
  sort_order: number;
  created_at: string;
}