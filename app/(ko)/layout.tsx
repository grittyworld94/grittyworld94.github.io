import type { ReactNode } from "react";

import { baseMetadata } from "@/app/site-metadata";

import "@/app/globals.css";

export const metadata = baseMetadata;
export const viewport = { themeColor: "#f9faf7", colorScheme: "light" } as const;

export default function KoreanLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
