"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const KEY = "jobsolutionsllc-cookie-consent";

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    setVisible(!globalThis.localStorage.getItem(KEY));
  }, []);

  const accept = () => {
    globalThis.localStorage.setItem(KEY, "accepted");
    setVisible(false);
  };

  if (!mounted || !visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-xl sm:left-auto sm:right-6 sm:max-w-md">
      <p className="text-sm text-slate-700">
        We use cookies to improve site performance and understand traffic. You can continue with required cookies only.
      </p>
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={accept}>Accept Cookies</Button>
        <Button size="sm" variant="outline" onClick={accept}>Required Only</Button>
      </div>
    </div>
  );
}
