import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactButton({ className = "" }: { className?: string }) {
  return (
    <Button asChild className={`btn-cut h-auto shrink-0 gap-3 bg-cta px-8 py-4 text-sm font-semibold uppercase text-cta-foreground hover:bg-brand ${className}`}><Link to="/contact">
      Contact Us <ArrowRight className="size-4" />
    </Link></Button>
  );
}

export function CtaBand() {
  return (
    <section className="bg-muted">
      <div className="container-site flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <h3 className="max-w-3xl text-2xl font-medium text-heading">
          Get in touch with us to learn more about how we can <b className="text-brand">optimize your operational efficiency</b> and <b className="text-brand">help reduce costs.</b>
        </h3>
        <ContactButton />
      </div>
    </section>
  );
}
