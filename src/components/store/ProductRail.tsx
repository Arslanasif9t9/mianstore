import type { Product } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

interface ProductRailProps {
  products: Product[];
  /** Mobile layout: swipeable rail or a two-column grid. */
  mobile?: "rail" | "grid";
  columns?: string;
}

export function ProductRail({
  products,
  mobile = "rail",
  columns = "lg:grid-cols-4",
}: ProductRailProps) {
  if (mobile === "rail") {
    return (
      <>
        <div className="rail -mx-4 gap-3.5 px-4 pb-2 sm:-mx-6 sm:px-6 lg:hidden">
          {products.map((product) => (
            <div key={product.id} className="w-[calc(62vw)] max-w-[15rem] shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className={cn("hidden gap-5 lg:grid", columns)}>
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 70} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </>
    );
  }

  return (
    <div className={cn("grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3", columns)}>
      {products.map((product, i) => (
        <Reveal key={product.id} delay={i * 60} className="h-full">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
