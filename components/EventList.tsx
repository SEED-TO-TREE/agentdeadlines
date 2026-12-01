"use client";

import { useState, useMemo, useEffect } from "react";
import { ParsedEvent, Category, CategoryOption, Format, Status } from "@/lib/types";
import FilterBar from "./FilterBar";
import EventCard from "./EventCard";
import { calcDaysLeft } from "@/lib/daysLeft";

function recalcEvents(events: ParsedEvent[]): ParsedEvent[] {
  return events.map((e) => {
    const daysLeft = calcDaysLeft(e.deadlineDate);
    return { ...e, daysLeft, status: daysLeft >= 0 ? "upcoming" : "past" } as ParsedEvent;
  });
}

interface EventListProps {
  events: ParsedEvent[];
  categories: CategoryOption[];
}

interface GroupProps {
  title: string;
  color: string;
  dotColor: string;
  events: ParsedEvent[];
}

function EventGroup({ title, color, dotColor, events }: GroupProps) {
  if (events.length === 0) return null;
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
        <h2 className={`text-xs font-bold uppercase tracking-wider ${color}`}>{title}</h2>
        <span className="text-[10px] text-white/20">{events.length}</span>
      </div>
      <div className="flex flex-col gap-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}

export default function EventList({ events: serverEvents, categories }: EventListProps) {
  const [events, setEvents] = useState(() => recalcEvents(serverEvents));
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all");
  const [formatFilter, setFormatFilter] = useState<Format | "all">("all");
  const [statusFilter, setStatusFilter] = useState<Status>("upcoming");
  const [search, setSearch] = useState("");

  // Recalculate D-days every minute so past events move out of "upcoming" automatically
  useEffect(() => {
    setEvents(recalcEvents(serverEvents));
    const timer = setInterval(() => setEvents(recalcEvents(serverEvents)), 60_000);
    return () => clearInterval(timer);
  }, [serverEvents]);

  const totalEvents = events.length;
  const activeEvents = events.filter((e) => e.status === "upcoming").length;
  const hasEstimated = events.some((e) => e.estimated && e.status === "upcoming");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((e) => {
      if (statusFilter === "upcoming" && e.status !== "upcoming") return false;
      if (statusFilter === "past" && e.status !== "past") return false;
      if (categoryFilter !== "all" && !e.categories.includes(categoryFilter))
        return false;
      if (formatFilter !== "all" && e.format !== formatFilter) return false;
      if (q) {
        const matches =
          e.title.toLowerCase().includes(q) ||
          e.full_name.toLowerCase().includes(q) ||
          e.organizer.toLowerCase().includes(q) ||
          e.note.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });
  }, [events, categoryFilter, formatFilter, statusFilter, search]);

  const thisWeek = filtered.filter((e) => e.status === "upcoming" && e.daysLeft <= 7);
  const thisMonth = filtered.filter((e) => e.status === "upcoming" && e.daysLeft > 7 && e.daysLeft <= 30);
  const comingUp = filtered.filter((e) => e.status === "upcoming" && e.daysLeft > 30 && e.daysLeft <= 90);
  const later = filtered.filter((e) => e.status === "upcoming" && e.daysLeft > 90);
  const past = filtered.filter((e) => e.status === "past");

  const isUpcoming = statusFilter === "upcoming";

  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <label className="relative block w-full sm:w-72">
          <span className="sr-only">Search events</span>
          <input
            type="search"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#00ff88]/30"
          />
        </label>
        <p className="flex items-center gap-3 text-xs text-white/50" suppressHydrationWarning>
          <span>
            <span className="text-[#00ff88] font-mono font-bold">{activeEvents}</span> upcoming
          </span>
          <span className="text-white/20">·</span>
          <span>
            <span className="text-white font-mono font-bold">{totalEvents}</span> total
          </span>
        </p>
      </div>

      <FilterBar
        categories={categories}
        categoryFilter={categoryFilter}
        formatFilter={formatFilter}
        statusFilter={statusFilter}
        onCategoryChange={setCategoryFilter}
        onFormatChange={setFormatFilter}
        onStatusChange={setStatusFilter}
      />

      <div className="mt-6">
        {isUpcoming ? (
          <>
            <EventGroup title="This Week" color="text-red-400" dotColor="bg-red-400 animate-pulse" events={thisWeek} />
            <EventGroup title="This Month" color="text-orange-400" dotColor="bg-orange-400" events={thisMonth} />
            <EventGroup title="Coming Up" color="text-emerald-400" dotColor="bg-emerald-400" events={comingUp} />
            <EventGroup title="Later" color="text-white/40" dotColor="bg-white/30" events={later} />
            {filtered.length === 0 && (
              <div className="text-center py-16 text-white/30 text-sm">
                No upcoming events found.
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col gap-3">
            {past.length === 0 ? (
              <div className="text-center py-16 text-white/30 text-sm">
                No past events found.
              </div>
            ) : (
              past.map((event) => (
                <EventCard key={event.id} event={event} />
              ))
            )}
          </div>
        )}
      </div>

      {isUpcoming && hasEstimated && (
        <p className="text-[11px] text-white/30 mt-2">
          <span className="text-yellow-400/80">Est.</span> = date projected from previous years;
          confirm on the official page.
        </p>
      )}
    </main>
  );
}
