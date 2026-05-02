import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackMark – Save and organize Slack threads across workspaces",
  description: "Bookmark important Slack threads with tags and search across all workspaces from a unified dashboard. Built for engineering teams and technical leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c4b6b618-8554-425e-be59-4ef5984c6c3f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
