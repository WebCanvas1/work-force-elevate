import { useRequestDestination, useSetting } from "../lib/editable-settings";
import { EmployerFaqContent } from "../components/site/EmployerFaqContent";
import { ContentText, useContentValue } from "../lib/site-content";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  HardHat,
  Factory,
  Wrench,
  Warehouse,
  Truck,
  Sparkles,
  Briefcase,
  Users,
  ClipboardList,
  ShieldCheck,
  Zap,
  Plus,
  Minus,
} from "lucide-react";
import findStaff from "../assets/staff-banner-corinthian.jpg";
import { Field } from "./index";

export const Route = createFileRoute("/find-staff")({
  head: () => ({
    meta: [
      { title: "Find Staff — Request Skilled Workers | Your Crew" },
      { name: "description", content: "Request skilled construction, manufacturing, maintenance and warehousing staff across Melbourne and Victoria. 24-hour response, fully screened workers." },
      { property: "og:title", content: "Find Staff — Your Crew" },
      { property: "og:url", content: "/find-staff" },
    ],
    links: [{ rel: "canonical", href: "/find-staff" }],
  }),
  component: FindStaff,
});

const workforce = [
  { icon: HardHat, label: "Construction" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Wrench, label: "Maintenance" },
  { icon: ClipboardList, label: "Administration" },
  { icon: Warehouse, label: "Warehousing" },
  { icon: Users, label: "Labourers" },
  { icon: Briefcase, label: "Trades" },
  { icon: Sparkles, label: "Cleaners" },
];

const industries = ["Construction", "Warehousing", "Manufacturing", "Maintenance"];

function FindStaff() {
  const requestTo=useRequestDestination();
  const introImage=useSetting("staff.intro.image");
  const introBody=useSetting("staff.intro.body");
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-primary pt-32 pb-24 text-white md:pt-40 md:pb-32">
        <div className="absolute inset-0 -z-10">
          <img src={useContentValue("staff.hero.image", findStaff)} alt="Hiring skilled workers" className="h-full w-full object-cover object-[50%_10%] opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/55 to-primary/15" />
        </div>
        <div className="container-x max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">For Employers</p>
          <h1 className="text-balance mt-4 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            <ContentText id="staff.hero.title" fallback="The right workers on your site, when you need them." />
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/75">
            Request skilled labour hire for construction, manufacturing, maintenance and more.
            Fully screened workers, 24-hour response, Victoria wide.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={requestTo} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-primary shadow-lg shadow-accent/30">
              Request staff <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="tel:+61451267768" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white">
              Call 0451 267 768
            </a>
          </div>
        </div>
      </section>

      <section aria-label="You are in good hands with Your Crew" className="bg-white py-16">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <img src={introImage} alt="Your Crew team discussing staffing needs with a manufacturing worker" width={1600} height={1068} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl"><ContentText id="staff.intro.title" fallback="You're in good hands with Your Crew." /></h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{introBody}</p>
            <p className="mt-5 font-bold text-primary"><ContentText id="staff.intro.promise" fallback="You look after business, we’ll look after the people." /></p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-semibold text-white hover:bg-primary/90"><ContentText id="staff.intro.button" fallback="Get in Touch" /><ArrowRight className="h-5 w-5" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Why choose us</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-primary md:text-5xl"><ContentText id="staff.benefits.title" fallback="Reliable labour hire, without the hassle." /></h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Zap, t: "Rapid response", d: "Workers on site in as little as 24 hours." },
              { icon: ShieldCheck, t: "Pre-screened", d: "All workers vetted with required licences and tickets." },
              { icon: Users, t: "Culture fit", d: "We match people to your site and your team, not just the role." },
            ].map((x) => (
              <div key={x.t} className="rounded-3xl border border-border bg-background p-8">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-primary">
                  <x.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-primary">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Industries</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-primary md:text-5xl"><ContentText id="staff.industries.title" fallback="Trusted across every sector we serve." /></h2>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {industries.map((i) => (
              <div key={i} className="rounded-2xl border border-border bg-white px-5 py-6 text-center text-sm font-semibold text-primary transition-colors hover:border-accent">
                <ContentText id={`staff.sector.${i.toLowerCase()}`} fallback={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Available workforce</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-primary md:text-5xl"><ContentText id="staff.workforce.title" fallback="Skilled people, ready to work." /></h2>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {workforce.map((w, i) => (
              <motion.div
                key={w.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="group flex flex-col items-start gap-4 rounded-2xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-accent"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-white transition-colors group-hover:bg-accent">
                  <w.icon className="h-5 w-5" />
                </span>
                <p className="font-semibold text-primary"><ContentText id={`staff.workforce.${i}.label`} fallback={w.label} /></p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="request" className="bg-white py-24 md:py-32">
        <div className="container-x mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Request staff</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-primary md:text-5xl"><ContentText id="staff.form.title" fallback="Tell us what you need." /></h2>
            <p className="mt-4 text-muted-foreground">We'll come back to you within one business day.</p>
          </div>
          <RequestForm />
        </div>
      </section>
      <EmployerFaqContent showHeading />
    </div>
  );
}

function RequestForm() {
  const requestTo=useRequestDestination();
  const navigate = useNavigate();
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); void navigate({ to: requestTo }); }}
      className="mt-10 rounded-3xl border border-border bg-background p-8 md:p-12"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company" name="company" required />
        <Field label="Contact name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
        <Field label="Industry" name="industry" as="select">
          {industries.map((o) => <option key={o}>{o}</option>)}
        </Field>
        <Field label="Workers needed" name="count" type="number" />
        <Field label="Site location" name="location" />
        <Field label="Start date" name="start" type="date" />
      </div>
      <div className="mt-4">
        <Field label="Tell us about the role" name="details" as="textarea" />
      </div>
      <button type="button" onClick={() => void navigate({ to: requestTo })} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-accent">
        Request staff <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}