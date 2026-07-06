"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ShoppingCart, Menu, X, Phone, ChevronDown, User, Truck, Home as HomeIcon, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";
import { useRouter, useCart, type PageId } from "@/lib/store";
import { siteInfo, categories } from "@/lib/data";
import { cn } from "@/lib/utils";

const topNav: { label: string; page: PageId; category?: string }[] = [
  { label: "Home", page: "home" },
  { label: "Mobile Phones", page: "shop", category: "mobile-phones" },
  { label: "Watches", page: "shop", category: "watches" },
  { label: "Laptops", page: "shop", category: "laptops" },
  { label: "Cameras", page: "shop", category: "cameras" },
  { label: "Home Appliances", page: "shop", category: "home-appliances" },
  { label: "Blogs", page: "blog" },
  { label: "About", page: "about" },
  { label: "Contact", page: "contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useRouter((s) => s.navigate);
  const cartCount = useCart((s) => s.count());
  const setOpen = useCart((s) => s.setOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (page: PageId, params?: Record<string, unknown>) => {
    navigate(page, params as never);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-brand text-white text-xs">
        <div className="mx-auto max-w-7xl px-4 py-1.5 flex items-center justify-center gap-2 sm:gap-6 text-center">
          <span className="hidden sm:inline-flex items-center gap-1.5 font-medium">
            <Phone className="h-3 w-3" />
            <span>{siteInfo.location}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Zap className="h-3 w-3" />
            <span>10% OFF on Smart Watch • Fast Delivery • 100% Genuine Products</span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5">
            <Truck className="h-3 w-3" />
            <span>Nationwide Delivery</span>
          </span>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300 border-b",
          scrolled
            ? "bg-background/90 backdrop-blur-xl shadow-soft border-border/60"
            : "bg-background/60 backdrop-blur-md border-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            {/* Logo */}
            <button
              onClick={() => goTo("home")}
              className="flex items-center gap-2.5 shrink-0 group"
              aria-label="Myflashfilebd.com home"
            >
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-brand transition-transform group-hover:scale-105">
                <span className="text-white font-bold text-lg sm:text-xl">M</span>
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-flame ring-2 ring-background" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-base sm:text-lg font-bold text-foreground tracking-tight">
                  Myflashfile<span className="text-gradient-brand">bd</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.15em] text-brand uppercase">
                  Gadgets & Electronics
                </span>
              </div>
            </button>

            {/* Search bar (desktop) */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search for mobiles, watches, laptops..."
                  onFocus={() => goTo("shop")}
                  readOnly
                  className="w-full h-10 pl-10 pr-4 rounded-full bg-secondary border border-border/60 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/30 cursor-pointer"
                />
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:inline-flex h-10 w-10 rounded-full text-foreground hover:bg-secondary/80"
                aria-label="Account"
                onClick={() => goTo("account")}
              >
                <User className="h-4 w-4" />
              </Button>
              <button
                onClick={() => setOpen(true)}
                className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-gradient-to-br from-brand to-brand-dark text-white hover:scale-105 transition-transform flex items-center justify-center shadow-brand"
                aria-label="Cart"
              >
                <ShoppingCart className="h-4 w-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-flame text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-background">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu */}
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden h-10 w-10 rounded-full text-foreground hover:bg-secondary/80"
                    aria-label="Open menu"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[360px] p-0 bg-card">
                  <SheetHeader className="p-5 border-b border-border/60">
                    <SheetTitle className="flex items-center gap-2.5">
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-brand">
                        <span className="text-white font-bold">M</span>
                      </div>
                      <div className="flex flex-col leading-none">
                        <span className="font-display text-base font-bold text-foreground">
                          Myflashfile<span className="text-gradient-brand">bd</span>
                        </span>
                        <span className="text-[9px] font-medium tracking-[0.15em] text-brand uppercase">
                          Gadgets & Electronics
                        </span>
                      </div>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col p-3 overflow-y-auto max-h-[70vh] no-scrollbar">
                    <button
                      onClick={() => goTo("home")}
                      className="px-4 py-3 text-left text-base font-medium text-foreground/90 hover:bg-secondary/60 hover:text-brand rounded-xl transition-colors flex items-center gap-2"
                    >
                      <HomeIcon className="h-4 w-4" /> Home
                    </button>
                    <div className="my-2 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Shop by Category</div>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => goTo("shop", { category: cat.id })}
                        className="px-4 py-2.5 text-left text-sm text-foreground/80 hover:text-brand rounded-xl hover:bg-secondary/60 transition-colors flex items-center gap-2"
                      >
                        <span>{cat.emoji}</span>
                        {cat.name}
                      </button>
                    ))}
                    <div className="my-2 h-px bg-border/60" />
                    <button onClick={() => goTo("blog")} className="px-4 py-2.5 text-left text-sm text-foreground/80 hover:text-brand rounded-xl hover:bg-secondary/60 transition-colors">Blogs</button>
                    <button onClick={() => goTo("about")} className="px-4 py-2.5 text-left text-sm text-foreground/80 hover:text-brand rounded-xl hover:bg-secondary/60 transition-colors">About</button>
                    <button onClick={() => goTo("contact")} className="px-4 py-2.5 text-left text-sm text-foreground/80 hover:text-brand rounded-xl hover:bg-secondary/60 transition-colors">Contact</button>
                    <button onClick={() => goTo("account")} className="px-4 py-2.5 text-left text-sm text-foreground/80 hover:text-brand rounded-xl hover:bg-secondary/60 transition-colors">My Account</button>
                    <button onClick={() => goTo("order-tracking")} className="px-4 py-2.5 text-left text-sm text-foreground/80 hover:text-brand rounded-xl hover:bg-secondary/60 transition-colors">Order Tracking</button>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Category nav (desktop) */}
          <nav className="hidden lg:flex items-center gap-0.5 -mb-px h-11">
            {topNav.map((link) => (
              <button
                key={link.label}
                onClick={() => goTo(link.page, link.category ? { category: link.category } : undefined)}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </button>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
