import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { IMG, PRODUCT_GROUPS, EVENTS, SOCIAL, findProduct } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

const linkCls = "text-sm font-medium uppercase tracking-[0.12em] text-foreground hover:text-brand transition-colors";

export function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [group, setGroup] = useState(0);
  const selectedGroup = PRODUCT_GROUPS[group];
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-topbar text-topbar-foreground">
        <div className="container-site flex h-12 items-center justify-between">
          <div className="flex gap-3">
            <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-7 place-items-center rounded-full bg-brand text-xs font-bold text-brand-foreground">f</a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-7 place-items-center rounded-full bg-brand text-xs font-bold text-brand-foreground">in</a>
          </div>
          <a href="tel:+919824076542" className="flex items-center gap-2 font-mono text-base tracking-wide">
            <Phone className="size-4" /> +91 9824076542
          </a>
        </div>
      </div>
      <div className="border-b bg-background/95 backdrop-blur">
        <div className="container-site flex h-20 items-center justify-between">
          <Link to="/" aria-label="Shreeji Enterprises home">
            <img src={IMG.logo} alt="Shreeji Enterprises" className="h-14 w-auto" fetchPriority="high" />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
            <div onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)} onKeyDown={(e) => { if (e.key === "Escape") setProductsOpen(false); }}>
              <Button variant="ghost" aria-expanded={productsOpen} aria-controls="product-menu" onClick={() => { setProductsOpen(!productsOpen); setEventsOpen(false); }} className={`${linkCls} gap-1 px-0 hover:bg-transparent`}>Products <ChevronDown /></Button>
              {productsOpen && <div id="product-menu" className="absolute inset-x-0 top-full mx-auto max-w-[1290px] border-t-4 border-brand bg-card p-6 shadow-xl">
                <div className="grid grid-cols-[260px_1fr] gap-8">
                  <div className="flex flex-col gap-1 border-r pr-6">{PRODUCT_GROUPS.map((g, i) => <Button key={g.title} variant="ghost" onMouseEnter={() => setGroup(i)} onFocus={() => setGroup(i)} onClick={() => setGroup(i)} className={`h-auto justify-start whitespace-normal px-3 py-3 text-left ${i === group ? "bg-muted text-brand" : "text-heading"}`}>{g.title}</Button>)}</div>
                  <div className="grid grid-cols-3 gap-4">{selectedGroup?.slugs.map((slug) => { const p = findProduct(slug); return p ? <Link key={slug} to="/products/$slug" params={{ slug }} onClick={() => setProductsOpen(false)} className="flex items-center gap-3 text-sm font-medium text-heading hover:text-brand"><img src={p.image} alt="" className="size-16 object-cover" />{p.title}</Link> : null; })}</div>
                </div>
              </div>}
            </div>
            <Link to="/applications" className={linkCls} activeProps={{ className: "text-brand" }}>Applications</Link>
            <div className="relative" onMouseEnter={() => setEventsOpen(true)} onMouseLeave={() => setEventsOpen(false)} onKeyDown={(e) => { if (e.key === "Escape") setEventsOpen(false); }}>
              <Button variant="ghost" aria-expanded={eventsOpen} onClick={() => { setEventsOpen(!eventsOpen); setProductsOpen(false); }} className={`${linkCls} gap-1 px-0 hover:bg-transparent`}>Events <ChevronDown /></Button>
              {eventsOpen && <div className="absolute right-0 top-full w-72 border-t-4 border-brand bg-card py-2 shadow-lg"><Link to="/events" onClick={() => setEventsOpen(false)} className="block px-5 py-3 text-sm text-heading hover:bg-muted">All Events</Link>{EVENTS.map((event) => <Link key={event.slug} to="/events/$slug" params={{ slug: event.slug }} onClick={() => setEventsOpen(false)} className="block px-5 py-3 text-sm text-heading hover:bg-muted">{event.title}</Link>)}</div>}
            </div>
            <Link to="/about" className={linkCls} activeProps={{ className: "text-brand" }}>About</Link>
            <Link to="/contact" className={linkCls} activeProps={{ className: "text-brand" }}>Contact</Link>
          </nav>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav aria-label="Mobile navigation" className="container-site max-h-[70vh] overflow-y-auto pb-6 lg:hidden">
            <details className="border-b py-3"><summary className={`${linkCls} cursor-pointer`}>Products</summary>
              {PRODUCT_GROUPS.map((g) => <div key={g.title} className="py-3"><p className="mb-2 text-sm font-semibold text-brand">{g.title}</p>{g.slugs.map((slug) => { const p = findProduct(slug); return p ? <Link key={slug} to="/products/$slug" params={{ slug }} onClick={() => setOpen(false)} className="block py-2 pl-3 text-sm">{p.title}</Link> : null; })}</div>)}
            </details>
            <Link to="/applications" onClick={() => setOpen(false)} className={`${linkCls} block py-3`}>Applications</Link>
            <details className="border-b py-3"><summary className={`${linkCls} cursor-pointer`}>Events</summary>{EVENTS.map((event) => <Link key={event.slug} to="/events/$slug" params={{ slug: event.slug }} onClick={() => setOpen(false)} className="block py-2 pl-3 text-sm">{event.title}</Link>)}</details>
            <Link to="/about" onClick={() => setOpen(false)} className={`${linkCls} block py-3`}>About</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className={`${linkCls} block py-3`}>Contact</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
