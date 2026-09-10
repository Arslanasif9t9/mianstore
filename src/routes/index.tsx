import { createFileRoute } from "@tanstack/react-router";
import { Header, AnnouncementBar } from "@/components/store/Header";
import { Hero } from "@/components/store/Hero";
import { CategorySection } from "@/components/store/CategorySection";
import { ProductRail } from "@/components/store/ProductRail";
import { SectionHeading } from "@/components/store/SectionHeading";
import { byTag } from "@/data/catalog";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const featured = byTag("featured");

  return (
    <>
      <AnnouncementBar />
      <Header />
      <Hero />
      <CategorySection />
      <section id="featured" className="section-y">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Featured"
            title="Popular picks this week"
            description="Handpicked favourites across all six departments."
          />
          <ProductRail products={featured} />
        </div>
      </section>
    </>
  );
}
