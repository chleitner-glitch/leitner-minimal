import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leitner Studios",
  description: "Photography & Video Studios in DTLA",
  icons: {
    icon: "/logo.jpg",
  },
  openGraph: {
    title: "Leitner Studios",
    description: "Photography & Video Studios in DTLA",
    url: "https://leitnerstudiosla.com",
    siteName: "Leitner Studios",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}