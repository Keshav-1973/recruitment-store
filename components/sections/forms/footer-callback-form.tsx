"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FooterCallbackForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setServerError("");
    setSuccess("");
    setIsSubmitting(true);

    const normalizedEmail = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setServerError("Please enter a valid email.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/callback-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const fieldError = payload?.errors?.email?.[0];
        setServerError(fieldError ?? payload?.message ?? "Something went wrong. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setSuccess("Thanks. Our team will contact you shortly.");
      setEmail("");
    } catch {
      setServerError("Something went wrong. Please try again.");
    }

    setIsSubmitting(false);
  };

  return (
    <form className="mt-3 space-y-2" onSubmit={onSubmit} noValidate>
      <label htmlFor="footer-callback-email" className="sr-only">Email address</label>
      <Input
        id="footer-callback-email"
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <Button
        type="submit"
        size="sm"
        className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Request Call Back"}
      </Button>
      {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}
      {success ? <p className="text-sm text-emerald-700">{success}</p> : null}
    </form>
  );
}
