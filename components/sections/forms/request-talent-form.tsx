"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { requestTalentSchema, type RequestTalentInput } from "@/lib/validation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const employmentOptions = ["Full-time", "Contract", "Temporary", "Temp-to-Hire"] as const;

export function RequestTalentForm() {
  const [success, setSuccess] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RequestTalentInput>({
    resolver: zodResolver(requestTalentSchema),
    defaultValues: {
      employmentType: "Full-time",
    },
  });

  const onSubmit = async (data: RequestTalentInput) => {
    setSuccess("");
    setServerError("");

    const response = await fetch("/api/request-talent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      setServerError("Something went wrong. Please try again.");
      return;
    }

    setSuccess("Thanks. A recruiter will contact you soon.");
    reset({ employmentType: "Full-time" });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="companyName" className="mb-1 block text-sm font-medium text-slate-700">
          Company name
        </label>
        <Input id="companyName" {...register("companyName")} error={errors.companyName?.message} />
      </div>
      <div>
        <label htmlFor="contactName" className="mb-1 block text-sm font-medium text-slate-700">
          Contact name
        </label>
        <Input id="contactName" {...register("contactName")} error={errors.contactName?.message} />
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
        <label htmlFor="roleNeeded" className="mb-1 block text-sm font-medium text-slate-700">
          Role needed
        </label>
        <Input id="roleNeeded" {...register("roleNeeded")} error={errors.roleNeeded?.message} />
      </div>
      <div>
        <label htmlFor="employmentType" className="mb-1 block text-sm font-medium text-slate-700">
          Employment type
        </label>
        <select
          id="employmentType"
          className="h-11 w-full rounded-xl border border-[var(--color-border)] bg-white px-3 text-sm"
          {...register("employmentType")}
        >
          {employmentOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.employmentType ? (
          <p className="mt-1 text-xs text-red-600">{errors.employmentType.message}</p>
        ) : null}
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
        {isSubmitting ? "Submitting..." : "Request Talent"}
      </Button>
    </form>
  );
}
