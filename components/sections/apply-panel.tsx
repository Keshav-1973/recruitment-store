"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { ApplyForm } from "@/components/sections/forms/apply-form";

interface ApplyPanelProps {
  jobSlug: string;
  jobTitle: string;
}

export function ApplyPanel({ jobSlug, jobTitle }: ApplyPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="sticky top-24 space-y-4">
        <h2 className="text-2xl font-bold text-[var(--color-primary)]">Apply for this role</h2>
        <p className="text-sm text-slate-600">Ready to apply? Send your resume and we will follow up after review.</p>
        <Button onClick={() => setOpen(true)}>Apply Now</Button>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={`Apply: ${jobTitle}`}>
        <ApplyForm jobSlug={jobSlug} />
      </Modal>
    </>
  );
}
