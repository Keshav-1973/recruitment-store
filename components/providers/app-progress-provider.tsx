"use client";

import { AppProgressProvider } from "@bprogress/next";

interface AppRouteProgressProviderProps {
  children: React.ReactNode;
}

export function AppRouteProgressProvider({ children }: AppRouteProgressProviderProps) {
  return (
    <AppProgressProvider
      height="1px"
      color="var(--color-primary)"
      options={{ showSpinner: false }}
      shallowRouting
    >
      {children}
    </AppProgressProvider>
  );
}