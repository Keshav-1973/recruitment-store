"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  resumeSubmissionSchema,
  validateResumeFile,
  type ResumeSubmissionInput,
} from "@/lib/validation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ResumeSubmissionForm() {
  const [success, setSuccess] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");
  const [fileError, setFileError] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ResumeSubmissionInput>({
    resolver: zodResolver(resumeSubmissionSchema),
  });

  const onSubmit = async (data: ResumeSubmissionInput) => {
    setSuccess("");
    setServerError("");

    const formData = new FormData();
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("desiredRole", data.desiredRole);
    formData.append("location", data.location);
    if (data.message) formData.append("message", data.message);

    const input = document.getElementById("resume-file") as HTMLInputElement | null;
    const file = input?.files?.[0];
    const validationMessage = validateResumeFile(file);

    if (validationMessage) {
      setFileError(validationMessage);
      return;
    }

    setFileError("");
    formData.append("resume", file as File);

    const response = await fetch("/api/apply", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      setServerError("Could not submit your resume. Please try again.");
      return;
    }

    setSuccess("Thanks. A recruiter will review your resume and reach out soon.");
    reset();
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-slate-700">
            Full name
          </label>
          <Input id="fullName" {...register("fullName")} error={errors.fullName?.message} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <Input id="email" type="email" {...register("email")} error={errors.email?.message} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
            Phone
          </label>
          <Input id="phone" {...register("phone")} error={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="desiredRole" className="mb-1 block text-sm font-medium text-slate-700">
            Desired role
          </label>
          <Input id="desiredRole" {...register("desiredRole")} error={errors.desiredRole?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="location" className="mb-1 block text-sm font-medium text-slate-700">
          Location
        </label>
        <Input id="location" {...register("location")} error={errors.location?.message} />
      </div>

      <div>
        <label htmlFor="resume-file" className="mb-1 block text-sm font-medium text-slate-700">
          Resume (PDF or DOC, max 5MB)
        </label>
        <input
          id="resume-file"
          type="file"
          accept=".pdf,.doc,.docx"
          className="block w-full rounded-xl border border-[var(--color-border)] bg-white p-2 text-sm"
          onChange={(event) => {
            const file = event.target.files?.[0];
            setValue("message", "");
            setFileError(validateResumeFile(file) ?? "");
          }}
        />
        {fileError ? <p className="mt-1 text-xs text-red-600">{fileError}</p> : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Notes (optional)
        </label>
        <Textarea id="message" {...register("message")} error={errors.message?.message} />
      </div>

      {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}
      {success ? <p className="text-sm text-emerald-700">{success}</p> : null}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Resume"}
      </Button>
    </form>
  );
}
