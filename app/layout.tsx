import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "gibit",
  description: "A personal triage board for maintainers, shared with Claude.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
