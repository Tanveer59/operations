import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EPMS",
  description: "Etsy Production Management System",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-950 dark:bg-zinc-950 dark:text-zinc-50">{children}</body>
    </html>
  );
}
