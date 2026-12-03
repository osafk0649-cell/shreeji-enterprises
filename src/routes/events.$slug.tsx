import { createFileRoute, notFound } from "@tanstack/react-router";
import { EVENTS } from "@/lib/site-data";
import { PhotoGallery } from "@/components/site/PhotoGallery";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => { const event = EVENTS.find((e) => e.slug === params.slug); if (!event) throw notFound(); return event; },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Shreeji Enterprises` : "Event unavailable — Shreeji Enterprises";
    const description = loaderData ? `Photographs from ${loaderData.title}.` : "This event could not be found.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: EventPage,
});

function EventPage() {
  const event = Route.useLoaderData();
  return <><section className="bg-hero py-16"><div className="container-site"><h1 className="font-display text-6xl uppercase text-heading">{event.title}</h1></div></section>
    <section className="py-16"><div className="container-site"><PhotoGallery images={event.images} title={event.title} /></div></section></>;
}