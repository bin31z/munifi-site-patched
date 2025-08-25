import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Munifi Partners LLC",
  description: "Finance and IT support for local government",
  openGraph: {
    title: "Munifi Partners LLC",
    description: "Finance and IT support for local government",
    url: "https://munifipartners.com",
    siteName: "Munifi Partners",
    type: "website",
  },
  alternates: {
    canonical: "https://munifipartners.com",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
