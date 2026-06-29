"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmPopup } from "@/components/ui/confirm-popup";

export function AdminLogoutButton() {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onLogout = async () => {
    setIsLoading(true);

    const response = await fetch("/api/admin/logout", {
      method: "POST",
    });

    setIsLoading(false);

    if (!response.ok) {
      setConfirmOpen(false);
      return;
    }

    router.push("/admin/login");
    router.refresh();
  };

  return (
    <>
      <Button type="button" variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
        Logout
      </Button>

      <ConfirmPopup
        open={confirmOpen}
        title="Log out?"
        description="You will be redirected to the login page."
        icon={<LogOut className="h-5 w-5 text-red-500" />}
        confirmLabel="Log out"
        loadingLabel="Logging out..."
        onConfirm={onLogout}
        onCancel={() => setConfirmOpen(false)}
        isLoading={isLoading}
      />
    </>
  );
}