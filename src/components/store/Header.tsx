import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, Truck, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/data/catalog";
import { cn } from "@/lib/utils";

function Wordmark({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("group flex items-center gap-2", className)} aria-label="MIANSTORE home">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-soft transition-transform duration-300 group-hover:-rotate-6">
        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="font-display text-lg font-semibold tracking-[0.14em] text-foreground sm:text-xl">
        MIAN<span className="text-primary">STORE</span>
      </span>
    </a>
  );
}

function SearchField({ id, autoFocus = false }: { id: string; autoFocus?: boolean }) {
  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className="relative w-full"
      aria-label="Search products"
    >
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        autoFocus={autoFocus}
        placeholder="Search clothing, beauty, fragrances…"
        className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm shadow-soft outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/40"
      />
    </form>
  );
}

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[0.72rem] font-medium tracking-wide sm:text-xs">
        <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <p>
          Free home delivery within 5 KM
          <span className="hidden sm:inline"> · Quality family essentials, delivered with care</span>
        </p>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent transition-shadow duration-300 surface-glass",
        scrolled && "border-border shadow-soft",
      )}
    >
      {/* Desktop */}
      <div className="mx-auto hidden max-w-7xl items-center gap-6 px-6 py-3 lg:flex">
        <Wordmark />
        <div className="min-w-0 flex-1 px-4">
          <SearchField id="search-desktop" />
        </div>
        <nav aria-label="Account" className="flex shrink-0 items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Account">
            <User />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Wishlist">
            <Heart />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Shopping cart" className="relative">
            <ShoppingBag />
            <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-bold text-gold-foreground">
              0
            </span>
          </Button>
        </nav>
      </div>
      <nav
        aria-label="Main"
        className="mx-auto hidden max-w-7xl items-center gap-1 border-t border-border/70 px-6 lg:flex"
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="group relative px-3 py-3 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            {link.label}
            <span className="absolute inset-x-3 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-x-100" />
          </a>
        ))}
      </nav>

      {/* Mobile */}
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 lg:hidden">
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[86vw] max-w-sm overflow-y-auto p-0">
            <SheetTitle className="sr-only">MIANSTORE menu</SheetTitle>
            <div className="border-b border-border px-5 py-4">
              <Wordmark />
            </div>
            <div className="px-5 py-4">
              <SearchField id="search-drawer" />
            </div>
            <nav aria-label="Mobile" className="px-3 pb-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium transition-colors hover:bg-secondary active:bg-secondary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="grid grid-cols-2 gap-3 border-t border-border px-5 py-5">
              <Button variant="outline" className="w-full">
                <User /> Account
              </Button>
              <Button variant="outline" className="w-full">
                <Heart /> Wishlist
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        <Wordmark className="min-w-0 flex-1" />

        <Button
          variant="ghost"
          size="icon"
          aria-label={mobileSearch ? "Close search" : "Open search"}
          aria-expanded={mobileSearch}
          onClick={() => setMobileSearch((v) => !v)}
        >
          {mobileSearch ? <X /> : <Search />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="Shopping cart" className="relative">
          <ShoppingBag />
          <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-bold text-gold-foreground">
            0
          </span>
        </Button>
      </div>
      {mobileSearch ? (
        <div className="border-t border-border px-4 py-3 lg:hidden">
          <SearchField id="search-mobile" autoFocus />
        </div>
      ) : null}
    </header>
  );
}
