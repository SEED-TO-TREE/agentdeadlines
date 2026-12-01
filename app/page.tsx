import SectionPage from "@/components/SectionPage";
import { ParsedEvent } from "@/lib/types";

function buildJsonLd(events: ParsedEvent[]) {
  const upcoming = events.filter((e) => e.status === "upcoming");

  const items = upcoming.map((e, i) => ({
    "@type": "Event",
    position: i + 1,
    name: e.full_name,
    description: e.note,
    startDate: e.start_date,
    endDate: e.end_date,
    url: e.url,
    image: "https://agentdeadlines.com/og-image.png",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode:
      e.format === "online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : e.format === "in-person"
          ? "https://schema.org/OfflineEventAttendanceMode"
          : "https://schema.org/MixedEventAttendanceMode",
    location:
      e.format === "online"
        ? { "@type": "VirtualLocation", url: e.url }
        : e.format === "in-person"
          ? { "@type": "Place", name: "TBA", address: "TBA" }
          : [
              { "@type": "VirtualLocation", url: e.url },
              { "@type": "Place", name: "TBA", address: "TBA" },
            ],
    organizer: {
      "@type": "Organization",
      name: e.organizer,
      url: e.url,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: e.url,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AI Agent Hackathons & Competitions 2026–2027",
    description:
      "Curated list of AI agent hackathons, competitions, and benchmark challenges with deadlines.",
    numberOfItems: items.length,
    itemListElement: items,
  };
}

export default function Home() {
  return <SectionPage section="agents" jsonLd={buildJsonLd} />;
}
