import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  Construction, Ship, Warehouse, Truck, Building2, PackageSearch, ArrowRight, MapPin, Phone, Mail, MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import hero from "@/assets/hero.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";

// Placeholder until the client supplies their real WhatsApp number.
const WHATSAPP_NUMBER = "256700000000";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NilePeak Construction & Logistics | Kampala, Uganda" },
      { name: "description", content: "Road construction, civil engineering, freight forwarding, warehousing and fleet leasing across Uganda and East Africa." },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Construction, title: "Road Construction", text: "Tarmac highways, murram feeder roads and urban streets built to UNRA standards." },
  { icon: Ship, title: "Freight Forwarding", text: "Door-to-door cargo from Mombasa and Dar es Salaam ports to Kampala and beyond." },
  { icon: Warehouse, title: "Warehousing", text: "Secure bonded and general storage with inventory tracking in Namanve." },
  { icon: Truck, title: "Fleet Leasing", text: "Trucks, tippers and heavy plant on flexible short and long-term leases." },
  { icon: Building2, title: "Civil Engineering", text: "Bridges, drainage, culverts and structural works designed and delivered." },
  { icon: PackageSearch, title: "Procurement", text: "Sourcing of construction materials and equipment with full supply-chain support." },
];

const projects = [
  { img: hero.url, title: "Masaka–Mbarara Road Upgrade", tag: "Road Construction", span: "md:col-span-2 md:row-span-2" },
  { img: p2.url, title: "Ssezibwa River Bridge", tag: "Civil Engineering", span: "" },
  { img: p1.url, title: "Namanve Logistics Hub", tag: "Warehousing", span: "" },
  { img: p3.url, title: "Regional Haulage Fleet", tag: "Fleet Leasing", span: "md:col-span-3" },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  message: z.string().trim().min(1, "Please tell us about your project").max(1000),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <Projects />
      <Contact />
      <footer className="bg-navy-deep py-8 text-center text-sm text-primary-foreground/60">
        © {new Date().getFullYear()} NilePeak Construction & Logistics Ltd · Kampala, Uganda
      </footer>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle className="size-7" />
      </a>
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" className="font-display text-xl font-bold text-primary-foreground">
          Nile<span className="text-gold">Peak</span>
        </a>
        <nav className="hidden gap-8 text-sm text-primary-foreground/80 md:flex">
          <a href="#services" className="hover:text-gold">Services</a>
          <a href="#projects" className="hover:text-gold">Projects</a>
          <a href="#contact" className="hover:text-gold">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-deep">
      <img src={hero.url} alt="" className="absolute inset-0 size-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-linear-to-r from-navy-deep via-navy-deep/85 to-navy/30" />
      <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-36 md:pb-36 md:pt-48">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Kampala · Uganda · East Africa</p>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
          Building the roads. <span className="text-gold">Moving the region.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-primary-foreground/75">
          NilePeak delivers infrastructure and logistics solutions that connect Uganda's cities, industries and borders.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg" className="bg-gold text-navy-deep hover:bg-gold/90">
            <a href="#contact">Request Quote <ArrowRight /></a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-gold/50 bg-transparent text-primary-foreground hover:bg-gold/10 hover:text-primary-foreground">
            <a href="#projects">View Projects</a>
          </Button>
        </div>
        <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-gold/30 pt-8">
          {[["15+", "Years"], ["420km", "Roads built"], ["120", "Fleet units"]].map(([n, l]) => (
            <div key={l}>
              <dt className="font-display text-2xl font-bold text-gold md:text-3xl">{n}</dt>
              <dd className="text-xs uppercase tracking-wider text-primary-foreground/60">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">{title}</h2>
      <div className="mt-4 h-1 w-16 bg-gold" />
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="What we do" title="Our Services" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, title, text }) => (
          <article key={title} className="group rounded-lg border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-xl">
            <div className="grid size-12 place-items-center rounded-md bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy-deep">
              <Icon className="size-6" />
            </div>
            <h3 className="mt-6 text-lg font-semibold text-navy">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-navy py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Portfolio</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-primary-foreground md:text-4xl">Featured Projects</h2>
        <div className="mb-12 mt-4 h-1 w-16 bg-gold" />
        <div className="grid auto-rows-[240px] gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <figure key={p.title} className={`group relative overflow-hidden rounded-lg ${p.span}`}>
              <img src={p.img} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-navy-deep/90 via-navy-deep/20 to-transparent p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">{p.tag}</span>
                <span className="mt-1 font-display text-xl font-bold text-primary-foreground">{p.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    form.reset();
    toast.success("Thank you! Our team will get back to you within one business day.");
  }
  const field = (id: string, label: string, el: React.ReactNode) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {el}
      {errors[id] && <p className="text-sm text-destructive">{errors[id]}</p>}
    </div>
  );
  return (
    <section id="contact" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-2">
      <div>
        <SectionTitle kicker="Get in touch" title="Contact Us" />
        <p className="text-muted-foreground">Tell us about your project and we'll prepare a tailored quote.</p>
        <ul className="mt-8 space-y-4 text-sm">
          <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-gold" /> Plot 00, Kampala Road, Kampala, Uganda</li>
          <li className="flex gap-3"><Phone className="size-5 shrink-0 text-gold" /> +256 700 000 000</li>
          <li className="flex gap-3"><Mail className="size-5 shrink-0 text-gold" /> info@nilepeak.example</li>
        </ul>
      </div>
      <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border border-border bg-card p-8 shadow-sm">
        <div className="grid gap-5 sm:grid-cols-2">
          {field("name", "Full name", <Input id="name" name="name" maxLength={100} />)}
          {field("email", "Email", <Input id="email" name="email" type="email" maxLength={255} />)}
        </div>
        {field("phone", "Phone (optional)", <Input id="phone" name="phone" maxLength={30} />)}
        {field("message", "Project details", <Textarea id="message" name="message" rows={5} maxLength={1000} />)}
        <Button type="submit" size="lg" className="w-full bg-navy hover:bg-navy/90">Send Message</Button>
      </form>
    </section>
  );
}
