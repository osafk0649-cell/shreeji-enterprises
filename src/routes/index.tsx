import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { ContactButton, CtaBand } from "@/components/site/CtaBand";
import { ContactSection } from "@/components/site/ContactSection";
import { IMG, PRODUCTS, findProduct } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shreeji Enterprises — We Manage Energy | Ceramic Fibre & Refractory Products" },
      { name: "description", content: "Leading supplier of ceramic fibre products, insulation bricks, high alumina bricks, grinding media and refractory materials since 1986." },
      { property: "og:title", content: "Shreeji Enterprises — We Manage Energy" },
      { property: "og:description", content: "Ceramic fibre, insulation bricks, grinding media and refractory materials since 1986." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SLIDES = ["fiber-cement-board", "ceramic-fibre-boards", "morgan-insulation-bricks"]
  .map((s) => findProduct(s))
  .filter((p) => p !== undefined);

const HL = ["Ceramic Fibre Products", "Insulation Bricks & Blocks", "High Alumina Bricks", "Grinding Media", "Refractory Mortars", "Refractory Materials", "Ceramic Castables", "Refractory Bricks"];

function Index() {
  const [i, setI] = useState(0);
  const slide = SLIDES[i];
  const n = SLIDES.length;
  return (
    <>
      <section className="bg-hero">
        <div className="container-site grid items-center gap-14 pb-16 pt-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand"><span className="h-px w-8 bg-brand" />We foster innovation</p>
            <h1 className="mt-6 font-display text-7xl uppercase leading-[1.05] text-heading md:text-8xl">We Manage<br /><span className="text-brand">Energy</span></h1>
            <p className="mt-8 text-lg leading-relaxed">
              We are the leading supplier of{" "}
              {HL.map((h, k) => <span key={h}><b className="text-brand">{h}</b>{k < HL.length - 1 ? ", " : ""}</span>)} etc.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Since 1986, we have provided a total product package for thermal insulation for a variety of industries including Sanitary Ware, Wall &amp; Floor Tiles, Vitrified Tiles, Crockery, Porcelain, Glass, Textile, Cement, Power, Iron &amp; Steel, Rolling Mills, and a lot more!</p>
            <p className="mt-5 text-lg text-muted-foreground">We also deal with well-known Furnace Manufacturers &amp; Consultants.</p>
            <ContactButton className="mt-10" />
          </div>
          {slide && (
            <div className="border-t-4 border-cta bg-card p-9 shadow-2xl">
              <Link to="/products/$slug" params={{ slug: slide.slug }}>
                <img src={slide.image} alt={slide.title} className="aspect-square w-full object-cover" fetchPriority="high" />
              </Link>
              <div className="mt-6 flex items-center justify-between">
                <Link to="/products/$slug" params={{ slug: slide.slug }} className="text-2xl font-semibold text-heading hover:text-brand">{slide.title}</Link>
                <span className="text-sm">{i + 1} / {n}</span>
              </div>
              <div className="mt-5 flex justify-end gap-3">
                <Button variant="outline" size="icon" title="Previous product" aria-label="Previous product" onClick={() => setI((i - 1 + n) % n)} className="rounded-none border-brand text-brand hover:bg-brand hover:text-brand-foreground"><ArrowLeft /></Button>
                <Button variant="outline" size="icon" title="Next product" aria-label="Next product" onClick={() => setI((i + 1) % n)} className="rounded-none border-brand text-brand hover:bg-brand hover:text-brand-foreground"><ArrowRight /></Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <h2 className="font-display text-5xl uppercase md:text-6xl"><span className="text-brand">Authorized</span> <span className="text-heading">Dealers For</span></h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {[
              { img: IMG.thermal, alt: "Murugappa Morgan Thermal Ceramics", text: "Murugappa Morgan Thermal Ceramics Ltd., has led the way in the production and marketing of ceramic fibre products both inside and outside of India since 1984. MMTCL is a joint venture between Carborundum Universal Ltd. and the Thermal Ceramics India division of Morgan Crucible Co., plc., U.K. MMTCL is the first and only company in India with the capacity to produce Ceramic Fibre Products using both blown and spun technology." },
              { img: IMG.cumi, alt: "CUMI", text: "Part of the 120-year-old Murugappa Group, it has a diverse set of operations. The vast team at CUMI invents & creates high-quality material solutions and world-class services in the fields of abrasives, electro minerals, ceramics, refractories, & energy storage materials for customers in a variety of industries, including engineering, fabrication, auto parts, infrastructure, steel, glass, power generation and distribution, mining, and aerospace." },
            ].map((d) => (
              <div key={d.alt} className="border bg-card p-8 shadow-sm">
                <img src={d.img} alt={d.alt} className="h-16 w-auto" loading="lazy" />
                <p className="mt-6 leading-relaxed text-muted-foreground">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <section className="py-20">
        <div className="container-site">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">What we offer</p>
          <h2 className="mt-3 font-display text-5xl uppercase text-heading md:text-6xl">Our <span className="text-brand">Solution</span></h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">We cater to a diverse set of industries and provide them with <b className="text-heading">state-of-the-art</b> solutions to ensure their challenges in manufacturing are overcome, with <b className="text-heading">reduced costs</b> and <b className="text-heading">optimized operational efficiency</b>.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="group overflow-hidden border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="overflow-hidden"><img src={p.image} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="flex items-center justify-between p-5">
                  <b className="text-lg text-heading group-hover:text-brand">{p.title}</b>
                  <ArrowRight className="size-5 text-brand" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-16">
        <div className="container-site">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-brand">Our associates</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-12">
            {IMG.associates.map((a) => <img key={a} src={a} alt="Associate logo" className="h-14 w-auto" loading="lazy" />)}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
