import { ArrowRight, BadgeCheck, Sparkles, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-composition.jpg";

const highlights = [
  { icon: Truck, label: "Free delivery within 5 KM" },
  { icon: BadgeCheck, label: "Quality checked products" },
  { icon: Sparkles, label: "New arrivals every week" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_15%_0%,var(--color-sand),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="animate-drift-glow pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-gold/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-drift-glow pointer-events-none absolute -bottom-32 left-[-6rem] -z-10 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16 lg:grid-cols-2 lg:gap-14">
        <div className="reveal is-visible">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-primary shadow-soft">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Family shopping, made simple
          </span>
          <h1 className="text-balance-tight mt-5 text-[2rem] font-semibold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            Everything Your Family Needs,{" "}
            <span className="text-primary">All in One Store</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Shop kids clothing and school uniforms, makeup and beauty, undergarments,
            fragrances and everyday personal-care essentials — carefully selected for
            every member of the family.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href="#featured">
                Shop Now <ArrowRight />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#categories">Explore Categories</a>
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
                <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[1.75rem] shadow-lift ring-1 ring-border">
            <img
              src={heroImage}
              alt="Kids clothing, a school uniform shirt, perfume, skincare cream, shampoo and soap arranged together"
              width={1200}
              height={1200}
              fetchPriority="high"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
            />
          </div>
          <div className="animate-float-soft absolute -bottom-4 left-3 hidden rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lift backdrop-blur sm:block">
            <p className="text-xs text-muted-foreground">Trusted by families in</p>
            <p className="font-display text-base font-semibold">Lahore · Karachi · Multan</p>
          </div>
          <div
            className="animate-float-soft absolute -right-2 top-6 hidden rounded-2xl border border-border bg-card/95 px-4 py-3 text-center shadow-lift backdrop-blur md:block"
            style={{ animationDelay: "-4s" }}
          >
            <p className="font-display text-xl font-semibold text-primary">6</p>
            <p className="text-[0.7rem] text-muted-foreground">Departments</p>
          </div>
        </div>
      </div>
    </section>
  );
}
