import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Building2,
  CalendarDays,
  CloudDownload,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { PlanCard } from "@/components/ayarnet/plan-card";
import { ResilientImage } from "@/components/ayarnet/resilient-image";
import { SiteHeader } from "@/components/ayarnet/site-header";
import { assets, businessPlans, contactNumbers, homePlans, links } from "@/data/ayarnet";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AyarNet | Home & Business Internet Plans" },
      {
        name: "description",
        content: "Explore AyarNet home and business internet plans, available service areas, and package benefits in Yangon.",
      },
      { property: "og:title", content: "AyarNet | Home & Business Internet Plans" },
      {
        property: "og:description",
        content: "Uninterrupted internet services with flexible plans, unlimited usage, and professional support.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: assets.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: assets.hero },
    ],
  }),
  component: Index,
});

const benefits = [
  { label: "Award Winning Services", icon: Award },
  { label: "Unlimited Downloads", icon: CloudDownload },
  { label: "Flexible Contract Lengths", icon: CalendarDays },
  { label: "Professional Support", icon: Phone },
] as const;

function Index() {
  return (
    <div id="top" className="overflow-x-clip">
      <SiteHeader />

      <main>
        <section aria-labelledby="hero-title" className="px-3 pb-3 pt-3 sm:px-6 sm:pb-6 lg:px-8">
          <div className="relative mx-auto min-h-[34rem] max-w-[1600px] overflow-hidden rounded-3xl bg-brand-navy sm:min-h-[40rem] sm:rounded-4xl lg:min-h-[43rem]">
            <ResilientImage
              asset="hero"
              alt="AyarNet team working together in a bright office"
              width="1920"
              height="1078"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="hero-overlay absolute inset-0" />
            <div className="relative flex min-h-[34rem] items-end justify-center px-6 pb-20 pt-32 text-center sm:min-h-[40rem] sm:pb-24 lg:min-h-[43rem]">
              <div className="reveal-up">
                <span aria-hidden="true" className="mx-auto mb-6 block h-1.5 w-16 rounded-full bg-primary" />
                <h1 id="hero-title" className="font-display text-[clamp(3.5rem,10vw,8.5rem)] font-semibold leading-none tracking-[-0.065em] text-on-dark">
                  AYARNET
                </h1>
              </div>
            </div>
            <a
              href="#services"
              aria-label="Scroll to services"
              className="absolute bottom-6 right-6 inline-flex size-12 items-center justify-center rounded-full border border-on-dark/30 bg-on-dark/10 text-on-dark backdrop-blur-md transition-colors hover:bg-on-dark/20 sm:bottom-8 sm:right-8"
            >
              <ArrowDown aria-hidden="true" className="size-5" />
            </a>
          </div>
        </section>

        <section id="services" aria-labelledby="services-title" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-navy sm:rounded-4xl">
            <ResilientImage
              asset="services"
              alt="Connected digital network"
              width="2000"
              height="1333"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="services-overlay absolute inset-0" />
            <div className="relative mx-auto flex min-h-[25rem] max-w-4xl flex-col items-center justify-center px-6 py-16 text-center sm:px-12 sm:py-20">
              <span aria-hidden="true" className="mb-7 h-1.5 w-14 rounded-full bg-primary" />
              <h2 id="services-title" className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-on-dark sm:text-4xl lg:text-5xl">
                We provide a wide range of Services
              </h2>
              <p className="mt-6 max-w-3xl text-pretty text-base leading-7 text-on-dark-muted sm:text-lg sm:leading-8">
                We provide a wide range of Services Don’t let downtime slow you down. AyarNet is a self-diagnosing ISP that will anticipate your problems and provide you uninterrupted services.
              </p>
            </div>
          </div>
        </section>

        <section id="home-internet" aria-labelledby="home-plans-title" className="bg-brand-ice px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 id="home-plans-title" className="section-heading text-center">Home Internet Plan</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7">
              {homePlans.map((plan) => (
                <PlanCard key={plan.price} plan={plan} />
              ))}
            </div>
          </div>
        </section>

        <section id="business-internet" aria-labelledby="business-plans-title" className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 id="business-plans-title" className="section-heading text-center">Business Internet Plan</h2>
            <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7">
              {businessPlans.map((plan) => (
                <PlanCard key={plan.name} plan={plan} />
              ))}
            </div>
          </div>
        </section>

        <section id="coverage" aria-labelledby="coverage-title" className="bg-brand-ice px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 id="coverage-title" className="section-heading mx-auto max-w-3xl text-center">
              AyerNet Internet Service Available Area
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <span className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                <ResilientImage asset="available" alt="" width="50" height="50" className="size-4" />
                Available
              </span>
              <span className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                <ResilientImage asset="inProgress" alt="" width="50" height="50" className="size-4" />
                In Progress
              </span>
            </div>
            <a
              href={assets.map}
              aria-label="Open AyarNet service area map"
              className="group relative mt-10 block overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-card transition-shadow hover:shadow-float sm:rounded-4xl sm:p-3"
            >
              <ResilientImage
                asset="map"
                alt="AyarNet internet service coverage in South Dagon and Tamwe Township, Yangon"
                width="1804"
                height="716"
                loading="lazy"
                className="aspect-[1804/716] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.01] sm:rounded-3xl"
              />
              <span className="absolute bottom-6 right-6 inline-flex size-12 items-center justify-center rounded-full bg-card text-foreground shadow-card transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:bottom-8 sm:right-8">
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </span>
            </a>
          </div>
        </section>

        <section id="why-us" aria-labelledby="why-us-title" className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl text-center">
            <h2 id="why-us-title" className="section-heading">WHY CHOOSE US?</h2>
            <p className="section-intro">
              No more waiting. No more lags. No more buffering. AyerNet allows you to enjoy your internet experience without having you lose your precious time. Don’t let downtime slow you down. AyerNet is a self-diagnosing ISP that will anticipate your problems and provide you uninterrupted services.
            </p>
            <p className="mt-8 text-sm font-medium text-primary">What else we are offering</p>
          </div>
        </section>

        <section id="package-benefits" aria-labelledby="benefits-title" className="bg-brand-ice px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 id="benefits-title" className="section-heading text-center">Included in all our packages</h2>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-16 lg:grid-cols-4 lg:gap-7">
              {benefits.map(({ label, icon: Icon }) => (
                <article key={label} className="flex flex-col items-center text-center">
                  <div className="mb-6 inline-flex size-16 items-center justify-center rounded-2xl border border-primary/15 bg-card text-primary shadow-card sm:size-20 sm:rounded-3xl">
                    <Icon aria-hidden="true" className="size-7 sm:size-8" strokeWidth={1.8} />
                  </div>
                  <h3 className="max-w-44 text-balance font-display text-base font-medium leading-6 text-foreground sm:text-lg sm:leading-7">{label}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact-cta" aria-labelledby="contact-cta-title" className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-navy px-6 py-16 text-center shadow-float sm:rounded-4xl sm:px-12 sm:py-20 lg:py-24">
            <div aria-hidden="true" className="absolute -right-16 -top-24 size-64 rounded-full border-[48px] border-primary/10" />
            <div aria-hidden="true" className="absolute -bottom-32 -left-20 size-72 rounded-full border-[56px] border-primary/5" />
            <div className="relative mx-auto max-w-4xl">
              <h2 id="contact-cta-title" className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-on-dark sm:text-4xl lg:text-[2.75rem]">
                Interested? Give us a call or sign up online.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-on-dark-muted sm:text-lg sm:leading-8">
                This results in fewer hops between you and what you’re looking for online, leading to a more seamless experience.
              </p>
              <a href="tel:+959881729595" className="primary-action mt-9">
                <Phone aria-hidden="true" className="size-4" />
                09 88 172 9595
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card px-5 pb-8 pt-16 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-24">
            <section aria-labelledby="company-title">
              <h2 id="company-title" className="font-display text-xl font-semibold tracking-[-0.025em] text-foreground">Company</h2>
              <ResilientImage
                asset="logo"
                alt="AyarNet Internet & Cloud Services"
                width="1000"
                height="343"
                loading="lazy"
                className="mt-7 h-16 w-auto"
              />
              <p className="mt-6 max-w-md text-sm leading-6 text-muted-foreground">
                Elevate Your Experience with AyarCloud<br />Poduct By AyarNet
              </p>
              <p className="mt-6 flex max-w-md items-start gap-3 text-sm leading-6 text-muted-foreground">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>Room 3008,Level-2,Taw Win Center,Pyay Road,Yangon</span>
              </p>
            </section>

            <section aria-labelledby="contact-info-title">
              <h2 id="contact-info-title" className="font-display text-xl font-semibold tracking-[-0.025em] text-foreground">Contact Info</h2>
              <p className="mt-7 flex items-center gap-3 text-sm font-medium text-foreground">
                <Building2 aria-hidden="true" className="size-5 text-primary" />
                Internet Service Contact
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {contactNumbers.map((number) => (
                  <a
                    key={number.display}
                    href={number.href}
                    className="flex items-center gap-3 rounded-xl text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Phone aria-hidden="true" className="size-4 shrink-0 text-primary" />
                    {number.display}
                  </a>
                ))}
              </div>
              <a href="mailto:sales@ayarnet.com" className="mt-6 inline-flex items-center gap-3 rounded-xl text-sm text-muted-foreground transition-colors hover:text-primary">
                <Mail aria-hidden="true" className="size-4 text-primary" />
                sales@ayarnet.com
              </a>
            </section>
          </div>

          <div className="mt-14 border-t border-border pt-7">
            <p className="text-xs text-muted-foreground">© Copyright AyarNet Co.,LTD.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

