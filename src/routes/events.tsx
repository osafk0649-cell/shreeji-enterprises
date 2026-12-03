import { createFileRoute, Link } from "@tanstack/react-router";
import { EVENTS } from "@/lib/site-data";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [
    { title: "Events — Shreeji Enterprises" },
    { name: "description", content: "Shreeji Enterprises dealer meetings and Indian Ceramics exhibition photographs." },
    { property: "og:title", content: "Events — Shreeji Enterprises" },
    { property: "og:description", content: "Our dealer meetings and ceramic industry exhibitions." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EventsPage,
});

function EventsPage() {
  return <>
    <section className="bg-hero py-16"><div className="container-site"><h1 className="font-display text-7xl uppercase text-heading">Events</h1></div></section>
    <section className="py-16"><div className="container-site grid gap-8 md:grid-cols-2">
      {EVENTS.map((event) => <Link key={event.slug} to="/events/$slug" params={{ slug: event.slug }} className="group border bg-card">
        <img src={event.images[0]} alt={event.title} className="aspect-[3/2] w-full object-cover" />
        <h2 className="p-6 font-display text-3xl text-heading group-hover:text-brand">{event.title}</h2>
      </Link>)}
    </div></section><CtaBand />
  </>;
}