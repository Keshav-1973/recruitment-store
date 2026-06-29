"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applySchema, type ApplyInput, validateResumeFile } from "@/lib/validation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface ApplyFormProps {
  jobSlug: string;
}

export function ApplyForm({ jobSlug }: ApplyFormProps) {
  const [success, setSuccess] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");
  const [fileError, setFileError] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplyInput>({
    resolver: zodResolver(applySchema),
    defaultValues: {
      jobSlug,
    },
  });

  const onSubmit = async (data: ApplyInput) => {
    setSuccess("");
    setServerError("");

    const fileInput = document.getElementById("apply-resume") as HTMLInputElement | null;
    const file = fileInput?.files?.[0];

    const fileValidation = validateResumeFile(file);
    if (fileValidation) {
      setFileError(fileValidation);
      return;
    }

    setFileError("");

    const formData = new FormData();
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("linkedIn", data.linkedIn ?? "");
    formData.append("message", data.message);
    formData.append("jobSlug", jobSlug);
    formData.append("resume", file as File);

    const response = await fetch("/api/apply", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      setServerError("Could not submit your application. Please try again.");
      return;
    }

    setSuccess("Application sent. We will review it and follow up shortly.");
    reset({ jobSlug });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-slate-700">
          Full name
        </label>
        <Input id="fullName" {...register("fullName")} error={errors.fullName?.message} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <Input id="email" type="email" {...register("email")} error={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
            Phone
          </label>
          <Input id="phone" {...register("phone")} error={errors.phone?.message} />
        </div>
      </div>
      <div>
        <label htmlFor="linkedIn" className="mb-1 block text-sm font-medium text-slate-700">
          LinkedIn URL (optional)
        </label>
        <Input id="linkedIn" {...register("linkedIn")} error={errors.linkedIn?.message} />
      </div>
      <div>
        <label htmlFor="apply-resume" className="mb-1 block text-sm font-medium text-slate-700">
          Resume (PDF or DOC)
        </label>
        <input id="apply-resume" type="file" accept=".pdf,.doc,.docx" className="block w-full rounded-xl border border-[var(--color-border)] bg-white p-2 text-sm" />
        {fileError ? <p className="mt-1 text-xs text-red-600">{fileError}</p> : null}
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Message
        </label>
        <Textarea id="message" {...register("message")} error={errors.message?.message} />
      </div>

      {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}
      {success ? <p className="text-sm text-emerald-700">{success}</p> : null}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}
