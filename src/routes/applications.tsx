import { createFileRoute } from "@tanstack/react-router";
import { PhotoGallery } from "@/components/site/PhotoGallery";
import { galleries } from "@/lib/original-content";

export const Route = createFileRoute("/applications")({
  head: () => ({
    meta: [
      { title: "Applications — Shreeji Enterprises" },
      { name: "description", content: "Industries using Shreeji Enterprises thermal insulation and refractory products." },
      { property: "og:title", content: "Applications — Shreeji Enterprises" },
      { property: "og:description", content: "Thermal insulation solutions for ceramics, glass, cement, steel and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Applications,
});

function Applications() {
  return (
    <>
      <section className="bg-hero py-16"><div className="container-site"><h1 className="font-display text-7xl uppercase text-heading">Applications</h1></div></section>
      <section className="py-20">
        <div className="container-site"><PhotoGallery images={galleries.applications} title="Applications" /></div>
      </section>
    </>
  );
}
