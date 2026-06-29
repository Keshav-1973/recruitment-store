"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Job } from "@/types";

const PAGE_SIZE = 4;

interface JobsBoardProps {
  jobs: Job[];
}

export function JobsBoard({ jobs }: JobsBoardProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("all");
  const [category, setCategory] = useState("all");
  const [jobType, setJobType] = useState("all");
  const [page, setPage] = useState(1);

  const locations = useMemo(() => ["all", ...new Set(jobs.map((job) => job.location))], [jobs]);
  const categories = useMemo(() => ["all", ...new Set(jobs.map((job) => job.category))], [jobs]);
  const jobTypes = useMemo(() => ["all", ...new Set(jobs.map((job) => job.type))], [jobs]);

  const filteredJobs = useMemo(() => {
    const term = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesQuery =
        !term ||
        job.title.toLowerCase().includes(term) ||
        job.summary.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term);
      const matchesLocation = location === "all" || job.location === location;
      const matchesCategory = category === "all" || job.category === category;
      const matchesType = jobType === "all" || job.type === jobType;
      return matchesQuery && matchesLocation && matchesCategory && matchesType;
    });
  }, [query, location, category, jobType, jobs]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedJobs = filteredJobs.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const updateAndResetPage = (setter: (value: string) => void, value: string) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => updateAndResetPage(setQuery, event.target.value)}
            placeholder="Job title or keyword"
            className="h-11 w-full rounded-xl border border-[var(--color-border)] px-3"
          />
        </label>

        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Location</span>
          <select
            value={location}
            onChange={(event) => updateAndResetPage(setLocation, event.target.value)}
            className="h-11 w-full rounded-xl border border-[var(--color-border)] px-3"
          >
            {locations.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All locations" : item}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Category</span>
          <select
            value={category}
            onChange={(event) => updateAndResetPage(setCategory, event.target.value)}
            className="h-11 w-full rounded-xl border border-[var(--color-border)] px-3"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All categories" : item}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-700">Job type</span>
          <select
            value={jobType}
            onChange={(event) => updateAndResetPage(setJobType, event.target.value)}
            className="h-11 w-full rounded-xl border border-[var(--color-border)] px-3"
          >
            {jobTypes.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All types" : item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="text-sm text-slate-600">
        Showing {paginatedJobs.length} of {filteredJobs.length} roles
      </p>

      <div className="grid gap-4">
        {paginatedJobs.length === 0 ? (
          <Card>
            <p className="text-sm text-slate-600">No jobs matched your filters. Try a broader search.</p>
          </Card>
        ) : (
          paginatedJobs.map((job) => (
            <Card key={job.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-[var(--color-primary)]">{job.title}</h3>
                <Badge text={job.type} />
              </div>
              <p className="text-sm text-slate-600">
                {job.company} | {job.location} | Posted {formatDate(job.postedDate)}
              </p>
              <p className="text-sm text-slate-700">{job.summary}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">{job.category}</span>
                <Link href={`/jobs/${job.slug}`}>
                  <Button size="sm">View Job</Button>
                </Link>
              </div>
            </Card>
          ))
        )}
      </div>

      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <span className="text-sm text-slate-600">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
