import { useState, type FormEvent } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { CONTACTS, EMAIL } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

const schema = z.object({
  full_name: z.string().trim().min(1, "Please enter your full name").max(120),
  phone: z.string().trim().max(30).optional(),
  subject: z.string().trim().min(1, "Please enter a subject").max(200),
  email: z.string().trim().email("Please enter a valid email").max(200),
  company: z.string().trim().max(160).optional(),
  message: z.string().trim().min(1, "Please enter a message").max(3000),
});

const field = "w-full border border-input bg-background px-4 py-3 text-sm outline-hidden focus:border-cta";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const clean = Object.fromEntries(Object.entries(raw).filter(([, v]) => v.trim() !== ""));
    const parsed = schema.safeParse(clean);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      setStatus("error");
      return;
    }
    setStatus("sending");
    const { error: dbError } = await supabase.from("enquiries").insert({ ...parsed.data, phone: parsed.data.phone ?? null, company: parsed.data.company ?? null });
    if (dbError) {
      setError("Sorry, your message could not be sent. Please try again or email us.");
      setStatus("error");
      return;
    }
    form.reset();
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <label className="sm:col-span-2 text-sm">Full Name *<input name="full_name" className={`${field} mt-1`} required /></label>
      <label className="text-sm">Phone<input name="phone" type="tel" className={`${field} mt-1`} /></label>
      <label className="text-sm">Subject *<input name="subject" className={`${field} mt-1`} required /></label>
      <label className="text-sm">Email *<input name="email" type="email" className={`${field} mt-1`} required /></label>
      <label className="text-sm">Company Name<input name="company" className={`${field} mt-1`} /></label>
      <label className="sm:col-span-2 text-sm">Message *<textarea name="message" rows={5} className={`${field} mt-1`} required /></label>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "sending"} className="btn-cut h-auto bg-cta px-8 py-4 text-sm font-semibold uppercase text-cta-foreground transition hover:bg-brand disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        {status === "sent" && <p role="status" className="text-sm font-medium text-success">Thank you! Your message has been sent. We'll get back to you soon.</p>}
        {status === "error" && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
      </div>
    </form>
  );
}

export function DirectContacts() {
  return (
    <div>
      <h5 className="font-display text-2xl uppercase text-heading">Or contact us directly</h5>
      <ul className="mt-4 space-y-4">
        {CONTACTS.map((c) => (
          <li key={c.tel} className="flex items-center gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand font-display text-lg text-brand-foreground">{c.name[0]}</span>
            <div><b className="text-heading">{c.name}:</b> <a href={`tel:${c.tel}`} className="text-cta hover:text-brand">{c.phone}</a></div>
          </li>
        ))}
      </ul>
      <a href={`mailto:${EMAIL}`} className="mt-6 inline-block text-lg font-semibold text-brand hover:underline">{EMAIL}</a>
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contactus" className="py-20">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-5xl uppercase text-heading md:text-6xl"><span className="text-brand">Contact</span> Us</h2>
          <p className="mt-4 text-muted-foreground">Ready to start a conversation with us? Fill out this form for business enquiries.</p>
          <div className="mt-10"><DirectContacts /></div>
        </div>
        <div className="border-t-4 border-cta bg-card p-8 shadow-xl"><ContactForm /></div>
      </div>
    </section>
  );
}
