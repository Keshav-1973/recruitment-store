"use client";

import { Toaster } from "sonner";

export function SonnerProvider() {
  return (
    <Toaster
      position="bottom-right"
      richColors
      visibleToasts={1}
      closeButton
      toastOptions={{
        style: {
          borderRadius: "12px",
        },
      }}
    />
  );
}
