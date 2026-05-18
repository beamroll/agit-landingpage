import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agit - Undo, history, and proof for AI agents",
  description:
    "Agit is the safety layer that records autonomous agent work, risk, proof, and rollback paths across code, tools, packages, and databases.",
  metadataBase: new URL("https://github.com/beamroll/agit"),
  openGraph: {
    title: "Agit - Undo, history, and proof for AI agents",
    description:
      "A reversibility protocol for AI agents that touch real systems.",
    url: "https://github.com/beamroll/agit",
    siteName: "Agit",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
