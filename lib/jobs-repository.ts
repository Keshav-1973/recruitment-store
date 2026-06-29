import type { Job } from "@/types";
import { connection } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

type DbJob = {
  id: string;
  job_id: string | null;
  slug: string;
  title: string;
  company: string;
  location: string;
  category: string;
  type: Job["type"];
  posted_date: string;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  is_published: boolean;
};

function toJob(row: DbJob): Job {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    company: row.company,
    location: row.location,
    category: row.category,
    type: row.type,
    postedDate: row.posted_date,
    summary: row.summary,
    description: row.description,
    responsibilities: row.responsibilities,
    requirements: row.requirements,
    benefits: row.benefits,
  };
}

export async function getPublishedJobs() {
  await connection();

  let supabaseAdmin;
  try {
    supabaseAdmin = getSupabaseAdminClient();
  } catch {
    return [];
  }

  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("jobs")
    .select("*")
    .eq("is_published", true)
    .order("posted_date", { ascending: false });

  if (error) {
    console.error("[jobs-repository:getPublishedJobs]", error.message);
    return [];
  }

  if (!data || data.length === 0) {
    return [];
  }

  return (data as DbJob[]).map(toJob);
}

export async function getAllJobs() {
  let supabaseAdmin;
  try {
    supabaseAdmin = getSupabaseAdminClient();
  } catch {
    return [];
  }

  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[jobs-repository:getAllJobs]", error.message);
    return [];
  }

  return (data as DbJob[]) ?? [];
}

export async function getJobBySlug(slug: string) {
  await connection();

  let supabaseAdmin;
  try {
    supabaseAdmin = getSupabaseAdminClient();
  } catch {
    return null;
  }

  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("jobs")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("[jobs-repository:getJobBySlug]", error.message);
    return null;
  }

  if (!data) {
    return null;
  }

  return toJob(data as DbJob);
}