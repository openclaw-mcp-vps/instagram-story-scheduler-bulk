import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StoryBulk – Schedule Instagram Stories in Bulk",
  description: "Upload multiple story templates, schedule posting times, and auto-generate variations. Built for social media managers and small business owners."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="170e06c7-fa97-4388-9c51-f89f3c32a2d1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
