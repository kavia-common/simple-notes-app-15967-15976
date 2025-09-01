import type { Metadata } from "next";
import "./globals.css";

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
