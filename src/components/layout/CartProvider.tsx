"use client";
// Thin wrapper — CartStore is initialized via Zustand persist.
// This component exists so server components can wrap client children.
export function CartProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
