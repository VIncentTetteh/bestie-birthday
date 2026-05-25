import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Bestie",
  description: "A sealed birthday gift for Oheema D."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
