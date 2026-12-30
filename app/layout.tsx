import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VLOOP LIFE WEB | Smarter Commerce. Trusted Rewards.",
  description: "VLOOP marketplace preview — commerce first, customer benefits second, community third."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
