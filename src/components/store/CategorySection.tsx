import { ArrowUpRight } from "lucide-react";
import { categories, type Category } from "@/data/catalog";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

function CategoryCard({ category }: { category: Category }) {
  return (
    <a
      href="#featured"
      className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          width={800}
          height={1000}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 via-primary/45 to-transparent p-4 pt-14 text-primary-foreground">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-base font-semibold sm:text-lg">{category.name}</h3>
            <p className="mt-0.5 truncate text-xs text-primary-foreground/85">{category.blurb}</p>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background/95 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}

export function CategorySection() {
  return (
    <section id="categories" className="section-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Shop by category"
          title="Six departments, one trusted store"
          description="From school mornings to evening skincare — find the right thing for everyone at home."
        />
        <div className="rail -mx-4 gap-3.5 px-4 pb-2 sm:hidden">
          {categories.map((category) => (
            <div key={category.slug} className="w-[58vw] max-w-[14rem] shrink-0">
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {categories.map((category, i) => (
            <Reveal key={category.slug} delay={i * 70} className="h-full">
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
