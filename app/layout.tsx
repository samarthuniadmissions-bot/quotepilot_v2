import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuotePilot — Procurement clarity, in every comparison.",
  description: "A structured supplier quotation comparison workspace for sourcing and procurement teams. Compare line items, tax, freight and commercial gaps with clarity.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
