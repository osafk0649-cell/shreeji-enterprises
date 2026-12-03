import { Link } from "@tanstack/react-router";
import { EMAIL, IMG, OFFICES, SOCIAL } from "@/lib/site-data";
import { ArrowUp, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-topbar text-topbar-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="inline-block rounded bg-background p-3"><img src={IMG.logo} alt="Shreeji Enterprises" className="h-12" loading="lazy" /></div>
          <p className="mt-4 font-display text-3xl uppercase">We Manage Energy</p>
          <div className="mt-4 flex gap-3"><a href={SOCIAL.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-8 place-items-center rounded-full bg-brand text-brand-foreground">f</a><a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-8 place-items-center rounded-full bg-brand text-brand-foreground">in</a></div>
        </div>
        <div>
          <h4 className="font-display text-2xl uppercase">Useful links</h4>
          <ul className="mt-3 space-y-1.5 text-sm opacity-80">
            <li><Link to="/applications" className="hover:underline">Applications</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-2xl uppercase">Sales</h4>
          <ul className="mt-3 space-y-1.5 text-sm opacity-80">
            <li className="flex gap-3"><Phone className="size-4 shrink-0" /><a href="tel:+919824076542" className="hover:underline">+91 98240 76542</a></li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0" /><a href={`mailto:${EMAIL}`} className="break-all hover:underline">{EMAIL}</a></li>
            <li className="flex gap-3"><MapPin className="size-4 shrink-0" /><address className="not-italic">{OFFICES[0]?.lines.map((l) => <div key={l}>{l}</div>)}</address></li>
          </ul>
        </div>
      </div>
      <Button variant="secondary" size="icon" aria-label="Scroll to top" title="Scroll to top" className="fixed bottom-5 right-5 z-40 rounded-none bg-cta text-cta-foreground" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><ArrowUp /></Button>
      <div className="border-t border-topbar-foreground/15 py-5 text-center text-xs opacity-70">
        © {new Date().getFullYear()} Shreeji Enterprises. All rights reserved.
      </div>
    </footer>
  );
}
