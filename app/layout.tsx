import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VLOOP AI MART | International Platform",
  description: "VLOOP AI MART — International commerce platform preview. Smarter Commerce. Trusted Rewards."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
