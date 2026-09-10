import { Heart, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPKR, type Product } from "@/data/catalog";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          width={700}
          height={700}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 ? (
            <span className="rounded-full bg-rose px-2.5 py-1 text-[0.65rem] font-bold text-rose-foreground shadow-soft">
              −{discount}%
            </span>
          ) : null}
          {product.tags?.includes("new") ? (
            <span className="rounded-full bg-gold px-2.5 py-1 text-[0.65rem] font-bold text-gold-foreground shadow-soft">
              NEW
            </span>
          ) : null}
        </div>
        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-card/90 text-foreground shadow-soft backdrop-blur transition-colors hover:text-rose"
        >
          <Heart className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3.5 sm:p-4">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          {product.category}
        </p>
        <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-snug sm:text-[0.95rem]">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
          <span className="text-xs font-semibold">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="min-w-0">
            <p className="font-display text-base font-semibold sm:text-lg">
              {formatPKR(product.price)}
            </p>
            {product.oldPrice ? (
              <p className="text-xs text-muted-foreground line-through">
                {formatPKR(product.oldPrice)}
              </p>
            ) : null}
          </div>
          <Button
            size="icon"
            aria-label={`Add ${product.name} to cart`}
            className="h-10 w-10 shrink-0"
          >
            <ShoppingBag />
          </Button>
        </div>
      </div>
    </article>
  );
}
