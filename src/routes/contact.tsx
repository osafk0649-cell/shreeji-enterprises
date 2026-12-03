import { createFileRoute } from "@tanstack/react-router";
import { ContactForm, DirectContacts } from "@/components/site/ContactSection";
import { INDUSTRIES, OFFICES } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Shreeji Enterprises" },
      { name: "description", content: "Contact Shreeji Enterprises, Ahmedabad, for ceramic fibre, insulation and refractory product enquiries." },
      { property: "og:title", content: "Contact — Shreeji Enterprises" },
      { property: "og:description", content: "Send a business enquiry or call our Ahmedabad team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="bg-hero py-16">
        <div className="container-site">
          <h1 className="font-display text-7xl uppercase text-heading">Contact</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <h2 className="font-display text-5xl uppercase text-heading"><span className="text-brand">Contact</span> Us</h2>
            <p>We are the <b className="text-heading">leading supplier</b> of Ceramic Fibre Products, Insulation Bricks &amp; Blocks, High Alumina Bricks, Grinding Media, Refractory Materials, Castables, etc.</p>
            <p><b className="text-heading">Since 1986</b>, we have provided a total product package for thermal insulation for a variety of industries like <span className="text-brand">{INDUSTRIES.join(", ")}</span> etc.</p>
            <p>We also deal with the well known <b className="text-heading">Furnace Manufacturers &amp; Consultants.</b></p>
            <p>Get in touch with us to learn more about how we can <b className="text-brand">optimize your operational efficiency</b> and <b className="text-brand">help reduce costs</b>.</p>
          </div>
          <div className="border-t-4 border-cta bg-card p-8 shadow-xl"><ContactForm /></div>
        </div>
      </section>
      <section className="bg-muted py-20">
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <DirectContacts />
          <div className="lg:col-span-2">
            <h5 className="font-display text-2xl uppercase text-heading">Office locations</h5>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {OFFICES.map((o) => (
                <div key={o.title} className="border bg-card p-6">
                  <b className="text-brand">{o.title}</b>
                  <address className="mt-2 not-italic text-muted-foreground">{o.lines.map((l) => <div key={l}>{l}</div>)}</address>
                </div>
              ))}
            </div>
            <iframe title="Shreeji Enterprises office map" className="mt-6 h-80 w-full border" loading="lazy" src="https://www.google.com/maps?q=Abhijit+III,+Mithakali+Six+Road,+Ellisbridge,+Ahmedabad+380006&output=embed" />
          </div>
        </div>
      </section>
    </>
  );
}
