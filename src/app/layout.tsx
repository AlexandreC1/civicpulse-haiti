import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CivicPulse Haiti",
    template: "%s | CivicPulse Haiti",
  },
  description:
    "Track candidate promises and demand accountability for Haiti's 2026 elections.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
