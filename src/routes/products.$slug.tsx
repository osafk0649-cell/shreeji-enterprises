import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { ContactSection } from "@/components/site/ContactSection";
import { findProduct } from "@/lib/site-data";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = findProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Shreeji Enterprises` : "Product — Shreeji Enterprises";
    const desc = loaderData ? `${loaderData.title} supplied by Shreeji Enterprises, Ahmedabad.` : "Shreeji Enterprises products";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-site py-32 text-center">
      <h1 className="font-display text-5xl uppercase text-heading">Product not found</h1>
      <Link to="/" className="mt-6 inline-block text-brand underline">Back to home</Link>
    </div>
  ),
  errorComponent: () => <div className="container-site py-32 text-center">This product could not be loaded.</div>,
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const isDetail = !p.variants;
  return (
    <>
      <section className="bg-hero py-16">
        <div className="container-site">
          <h1 className="font-display text-6xl uppercase text-heading md:text-7xl">{p.title}</h1>
          {p.brand && <p className="mt-3 text-lg font-semibold text-brand">{p.brand}</p>}
        </div>
      </section>

      {p.variants && (
        <section className="py-16">
          <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {p.variants.map((v, k) => (
              <a key={v.name} href="#contactus" className="group border bg-card shadow-sm transition hover:shadow-lg">
                <img src={v.image ?? p.image} alt={v.name} loading={k < 3 ? "eager" : "lazy"} className="aspect-square w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-heading group-hover:text-brand">{v.name}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{v.temp}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {isDetail && (
        <section className="py-16">
          <div className="container-site grid gap-12 lg:grid-cols-2">
            <img src={p.image} alt={p.title} className="w-full border object-cover shadow-lg" fetchPriority="high" />
            <div>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn-cut bg-cta px-6 py-3 text-sm font-semibold uppercase tracking-widest text-cta-foreground hover:bg-brand">Buy now</Link>
                <a href="#contactus" className="border border-cta px-6 py-3 text-sm font-semibold uppercase tracking-widest text-cta hover:bg-muted">Contact us</a>
                {p.datasheet && <a href={p.datasheet} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-brand px-6 py-3 text-sm font-semibold uppercase tracking-widest text-brand hover:bg-muted"><Download className="size-4" />Download datasheet</a>}
              </div>
              {p.description && (
                <div className="mt-8">
                  <h2 className="font-display text-3xl uppercase text-heading">Description</h2>
                  {p.description.map((d) => <p key={d.slice(0, 20)} className="mt-4 leading-relaxed text-muted-foreground">{d}</p>)}
                </div>
              )}
            </div>
          </div>

          {p.features && (
            <div className="container-site mt-16">
              <h2 className="font-display text-4xl uppercase text-heading">Features</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {p.features.map((f, k) => (
                  <div key={f} className="flex gap-4 border bg-card p-5">
                    <span className="font-display text-3xl text-brand">{String(k + 1).padStart(2, "0")}</span>
                    <p className="text-muted-foreground">{f}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {p.applications && (
            <div className="container-site mt-16">
              <h2 className="font-display text-4xl uppercase text-heading">Technical Details — Applications</h2>
              <ul className="mt-6 list-disc space-y-2 pl-6 text-muted-foreground">{p.applications.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
          )}

          {p.properties && (
            <div className="container-site mt-16">
              <h2 className="font-display text-4xl uppercase text-heading">Main Properties</h2>
              <ul className="mt-6 list-disc space-y-2 pl-6 text-muted-foreground">{p.properties.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
          )}

          {p.specs && (
            <div className="container-site mt-16 overflow-x-auto">
              <h2 className="font-display text-4xl uppercase text-heading">Product Details</h2>
              <table className="mt-6 w-full min-w-[520px] border text-left text-sm">
                <thead className="bg-topbar text-topbar-foreground"><tr><th className="p-3">S.No</th><th className="p-3">Attributes</th><th className="p-3">Unit</th><th className="p-3">Value</th></tr></thead>
                <tbody>{p.specs.map(([a, u, v], k) => <tr key={a} className="border-t even:bg-muted"><td className="p-3">{k + 1}</td><td className="p-3">{a}</td><td className="p-3">{u}</td><td className="p-3 font-semibold">{v}</td></tr>)}</tbody>
              </table>
            </div>
          )}
        </section>
      )}

      <CtaBand />
      <ContactSection />
    </>
  );
}
