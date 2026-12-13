import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Sariaslan Trade — Procurement Solutions",
  description:
    "Sariaslan Trade sources the right goods and services on your behalf, at the most competitive price. You win the moment you buy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oswald.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
