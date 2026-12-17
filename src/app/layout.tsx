// 

import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The FLAM Project",
  description:
    "A digital studio exploring AI, technology, experiments and ideas. Find. Learn. Apply. Make.",
  openGraph: {
    title: "Shivam Sarkar — The FLAM Project",
    description: "Exploring AI. Building ideas. Creating what's next.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
