import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/CtaBand";
import { aboutParagraphs } from "@/lib/original-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Shreeji Enterprises" },
      { name: "description", content: "Since 1986, Shreeji Enterprises has supplied complete thermal insulation packages to industry." },
      { property: "og:title", content: "About — Shreeji Enterprises" },
      { property: "og:description", content: "Thermal insulation and refractory supplier since 1986." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="bg-hero py-16"><div className="container-site"><h1 className="font-display text-7xl uppercase text-heading">About <span className="text-brand">Us</span></h1></div></section>
      <section className="py-20">
        <div className="container-site">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {aboutParagraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
