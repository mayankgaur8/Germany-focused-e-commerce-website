import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Typed navigation helpers — use these instead of Next.js built-ins
// so all links are automatically locale-aware.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
