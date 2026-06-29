"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function AdminLogoutButton() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onLogout = async () => {
    setIsSubmitting(true);

    const response = await fetch("/api/admin/logout", {
      method: "POST",
    });

    setIsSubmitting(false);

    if (!response.ok) {
      return;
    }

    router.push("/admin/login");
    router.refresh();
  };

  return (
    <Button type="button" variant="outline" size="sm" onClick={onLogout} disabled={isSubmitting}>
      {isSubmitting ? "Logging out..." : "Logout"}
    </Button>
  );
}