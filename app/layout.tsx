import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const siteUrl = "https://agentdeadlines.com";

export const metadata: Metadata = {
  title: "AgentDeadlines — AI Agent Hackathon & Competition Deadline Tracker",
  // Per-page canonicals are set in each page's own metadata.
  description:
    "Never miss an AI Agent hackathon or competition deadline. Track upcoming AI agent competitions, hackathons, and benchmark challenges in one place.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "AgentDeadlines",
    description:
      "Never miss an AI Agent hackathon or competition deadline.",
    type: "website",
    url: siteUrl,
    siteName: "AgentDeadlines",
    images: [
      {
        url: "/og-image.png",
        width: 1194,
        height: 920,
        alt: "AgentDeadlines — AI Agent Hackathon & Competition Deadline Tracker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentDeadlines",
    description: "Never miss an AI Agent hackathon or competition deadline.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "dwwOjIBOH14Dt2kdvj5n_zjCdN-3VCtjTRBQ2_7VnLg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased flex flex-col">
        <Header />
        {/* Same intro on every tab; only the list below changes. */}
        <section className="w-full max-w-5xl mx-auto px-4 pt-8">
          <p className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Never miss a deadline.
          </p>
          <p className="text-white/50 text-sm mt-2 max-w-2xl leading-relaxed">
            AI agent hackathons, AI competitions, conference papers and sports tech calls in one
            place, sorted by what closes next.
          </p>
        </section>
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
