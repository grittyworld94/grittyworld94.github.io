import type { ReactNode } from "react";

import { baseMetadata } from "@/app/site-metadata";

import "@/app/globals.css";

export const metadata = baseMetadata;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
