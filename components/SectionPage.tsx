import { loadEvents, sortEvents } from "@/lib/parseEvents";
import { getSection, SectionId } from "@/lib/sections";
import { ParsedEvent } from "@/lib/types";
import EventList from "./EventList";

interface SectionPageProps {
  section: SectionId;
  /** Optional structured data built from this section's events. */
  jsonLd?: (events: ParsedEvent[]) => object;
}

/**
 * Server-rendered body for one data section (YAML file + filters).
 * Header, intro and footer live in the root layout, so every tab shares the
 * same chrome and only the list changes.
 */
export default function SectionPage({ section, jsonLd }: SectionPageProps) {
  const config = getSection(section);
  const events = sortEvents(loadEvents(config.file));

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(events)) }}
        />
      )}
      <h1 className="sr-only">{config.heading}</h1>
      <EventList
        events={JSON.parse(JSON.stringify(events))}
        categories={config.categories}
      />
    </>
  );
}
