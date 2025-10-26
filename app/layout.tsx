import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Civil Engineering Equipment Rentals",
  description: "Rent construction and civil engineering equipment",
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
