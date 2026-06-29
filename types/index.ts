export type JobType = "Full-time" | "Contract" | "Temporary" | "Temp-to-Hire";

export interface Job {
  id: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  category: string;
  type: JobType;
  postedDate: string;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export interface JobApplicationRecord {
  id: string;
  job_id: string;
  job_slug: string;
  full_name: string;
  email: string;
  phone: string;
  linked_in: string | null;
  message: string;
  resume_path: string;
  resume_name: string;
  resume_type: string;
  resume_size: number;
  created_at: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  content: string[];
}

export interface Industry {
  id: string;
  name: string;
  summary: string;
  roles: string[];
}
