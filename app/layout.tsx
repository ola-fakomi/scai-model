import type { Metadata } from "next";
import { JetBrains_Mono, Funnel_Sans, Glegoo } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-funnel-sans",
  display: "swap",
});

const glegoo = Glegoo({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-glegoo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SCAI – STEM Connect Attendee Index",
  description:
    "A scoring model that gives every attendee a score from 0–100 across five weighted pillars. Submission for the Technical Assistant role at Payaza Africa.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${funnelSans.variable} ${glegoo.variable}`}>
      <body className="noise-bg min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
