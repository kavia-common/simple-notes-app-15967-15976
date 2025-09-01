import type { Metadata } from "next";
import "./globals.css";

/**
 * PUBLIC_INTERFACE
 * Root layout is a Server Component (no "use client").
 * Do not export route segment config (revalidate, dynamic, fetchCache) from client components.
 * Keep such exports in server files only (e.g., src/app/config.ts) to avoid runtime errors.
 */

export const metadata: Metadata = {
  title: "Simple Notes",
  description: "A simple, modern notes app with a minimal light theme.",
  applicationName: "Simple Notes",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
