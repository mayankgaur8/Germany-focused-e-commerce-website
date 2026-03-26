// Root redirect — next-intl middleware handles locale detection.
// This file exists to satisfy Next.js route resolution for bare "/".
import { redirect } from "next/navigation";

export default function RootPage() {
  redirect("/de");
}
