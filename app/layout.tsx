import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kusam Bharath | Full Stack Developer",
  description:
    "Portfolio of Kusam Bharath — Full Stack Developer experienced with React.js, Next.js, MongoDB, REST APIs, Python, automation and Zoho CRM.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}