import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talents - Smart Budgeting for Couples",
  description:
    "AI-powered budgeting designed for couples. Shared dashboards, smart alerts, goal tracking, and bank sync — all in one place.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
