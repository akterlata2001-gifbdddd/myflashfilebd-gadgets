"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, Zap, ShoppingBag, ChevronRight, Truck, RefreshCw, ShieldCheck, Headphones,
  Flame, Check, Clock, Smartphone, Watch as WatchIcon, Laptop,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter, useCart } from "@/lib/store";
import {
  siteInfo, categories, products, blogPosts, getFeaturedProducts, formatPrice,
} from "@/lib/data";
import { ProductCard } from "@/components/site/product-card";

export function HomePage() {
  const navigate = useRouter((s) => s.navigate);
  const addItem = useCart((s) => s.addItem);
  const deals = getFeaturedProducts("deals");
  const popular = getFeaturedProducts("popular");
  const bestsellers = getFeaturedProducts("bestseller");
  const recentBlogs = blogPosts.slice(0, 3);

  // Featured hero deal (Tissot 1853 — highest discount 27%)
  const heroDeal = products.find((p) => p.id === 8) || deals[0];
  const secondaryDeal = products.find((p) => p.id === 11) || deals[1];

  // Top categories of the month (real from site)
  const topCats = [
    { name: "Mobile Phones", emoji: "📱", brands: ["i-Phone", "Vivo", "Oppo", "Realme", "Samsung"], cat: "mobile-phones", gradient: "from-blue-500/20 to-indigo-500/15" },
    { name: "Watches", emoji: "⌚", brands: ["Adimax", "Huawei", "Sonata", "Sveston", "Montrex"], cat: "watches", gradient: "from-amber-500/20 to-orange-500/15" },
    { name: "Laptop", emoji: "💻", brands: ["HP", "Walton", "Dell", "Lenovo", "ASUS"], cat: "laptops", gradient: "from-slate-500/20 to-zinc-500/15" },
  ];

  const handleHeroBuyNow = () => {
    if (!heroDeal) return;
    addItem({ id: heroDeal.id, name: heroDeal.name, price: heroDeal.price, emoji: heroDeal.emoji, gradient: heroDeal.gradient, brand: heroDeal.brand });
    navigate("checkout");
  };

  return (
    <>
      {/* PREMIUM HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid opacity-50" />
          <div className="absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-brand/20 to-flame/15 blur-3xl animate-pulse-soft" />
          <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-sky/15 to-brand/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-10 sm:pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center">
            {/* LEFT — Copy */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 text-center lg:text-left"
            >
              {/* Trust pills */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border/60 px-3 py-1.5 text-xs font-medium text-foreground/80 shadow-card">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-flame opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-flame" />
                  </span>
                  10% OFF Smart Watch
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border/60 px-3 py-1.5 text-xs font-medium text-foreground/80 shadow-card">
                  <ShieldCheck className="h-3 w-3 text-brand" /> 100% Genuine Products
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border/60 px-3 py-1.5 text-xs font-medium text-foreground/80 shadow-card">
                  <Headphones className="h-3 w-3 text-flame" /> 24/7 Support
                </span>
              </motion.div>

              {/* Big headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.05] tracking-tight text-balance">
                Latest Gadgets.{" "}
                <span className="relative inline-block">
                  <span className="text-gradient-brand">Best Prices.</span>
                  <motion.svg
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="absolute -bottom-2 left-0 w-full h-3 text-flame"
                    viewBox="0 0 300 12" fill="none" preserveAspectRatio="none"
                  >
                    <motion.path d="M2 8 Q 75 2, 150 6 T 298 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                  </motion.svg>
                </span>
                <br />
                <span className="text-foreground">Delivered fast.</span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-6 text-base sm:text-lg text-foreground/70 max-w-xl mx-auto lg:mx-0 text-pretty leading-relaxed"
              >
                Bangladesh&apos;s trusted destination for{" "}
                <span className="font-semibold text-foreground">mobiles</span>,{" "}
                <span className="font-semibold text-foreground">laptops</span>,{" "}
                <span className="font-semibold text-foreground">smart watches</span>, cameras & home appliances. Genuine products, competitive prices, nationwide delivery.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <Button size="lg" className="h-13 px-7 rounded-full bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white shadow-brand text-base font-medium group" onClick={() => navigate("shop")}>
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop All Products
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="outline" className="h-13 px-7 rounded-full border-2 border-border bg-card/60 backdrop-blur text-foreground hover:bg-secondary text-base font-medium" onClick={() => navigate("shop", { category: "watches" })}>
                  <WatchIcon className="mr-2 h-5 w-5 text-flame" />
                  Browse Watches
                </Button>
              </motion.div>

              {/* Payment methods row */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-muted-foreground"
              >
                <span className="uppercase tracking-wider">We accept:</span>
                {["bKash", "Nagad", "Rocket", "VISA", "Mastercard", "COD"].map((m) => (
                  <span key={m} className="font-semibold text-foreground/80">{m}</span>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT — Featured deal showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative h-[480px] sm:h-[520px] lg:h-[560px]"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] rounded-full bg-gradient-to-br from-brand/25 to-flame/15 blur-3xl" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] rounded-full border-2 border-dashed border-brand/20"
              />

              {/* Secondary card (behind, rotated) */}
              <motion.button
                onClick={() => navigate("product", { productId: secondaryDeal?.id || 11 })}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 right-2 sm:right-6 z-10 w-44 sm:w-52 bg-card rounded-2xl p-4 shadow-soft border border-border/60 hover:shadow-brand transition-all text-left rotate-[6deg] hover:rotate-0"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-500/20 flex items-center justify-center text-3xl">{secondaryDeal?.emoji || "🔊"}</div>
                  <Badge className="bg-flame/15 text-flame border-0 text-[10px]">Price Drop</Badge>
                </div>
                <div className="text-xs font-medium text-brand uppercase tracking-wider mb-1">Speakers</div>
                <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.5rem]">{secondaryDeal?.name || "Fluence Minimal Speaker"}</h3>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-display text-lg font-bold text-gradient-brand">৳{formatPrice(secondaryDeal?.price || 1999)}</span>
                </div>
              </motion.button>

              {/* Main featured deal card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-72 sm:w-80"
              >
                <div className="relative bg-card rounded-3xl overflow-hidden shadow-brand border border-border/60">
                  <div className="relative bg-gradient-to-r from-brand via-brand-dark to-flame px-5 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white">
                      <Flame className="h-4 w-4" fill="currentColor" />
                      <span className="font-display text-sm font-bold uppercase tracking-wider">Hot Deal</span>
                    </div>
                    <div className="flex items-center gap-1 text-white/90 text-xs font-medium">
                      <Clock className="h-3 w-3" /><span>Limited Time</span>
                    </div>
                  </div>
                  <div className={`relative h-44 bg-gradient-to-br ${heroDeal?.gradient || "from-zinc-700/30 to-slate-700/20"} flex items-center justify-center overflow-hidden`}>
                    <div className="absolute top-0 right-0 h-24 w-24 rounded-full border-2 border-dashed border-foreground/15" />
                    <div className="absolute bottom-0 left-0 h-16 w-16 rounded-full border border-foreground/10" />
                    <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="text-8xl drop-shadow-2xl select-none">{heroDeal?.emoji || "⌚"}</motion.div>
                    <div className="absolute top-3 left-3 bg-flame text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-flame">-{heroDeal?.tag?.replace("-", "") || "27%"}</div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="text-base">⌚</span>
                      <span className="text-xs font-medium text-brand uppercase tracking-wider">{heroDeal?.brand || "Tissot"} Watch</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-foreground leading-snug line-clamp-2 mb-3">{heroDeal?.name || "Tissot 1853 Watch"}</h3>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {["Genuine Product", "Best Price", "Fast Delivery"].map((feat) => (
                        <span key={feat} className="inline-flex items-center gap-1 text-[10px] font-medium text-foreground/70 bg-secondary px-2 py-0.5 rounded-full">
                          <Check className="h-2.5 w-2.5 text-brand" />{feat}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <div className="text-xs text-muted-foreground line-through">৳{formatPrice(heroDeal?.oldPrice || 48000)}</div>
                        <div className="font-display text-2xl font-bold text-gradient-brand">৳{formatPrice(heroDeal?.price || 35000)}</div>
                      </div>
                      <Button onClick={handleHeroBuyNow} size="sm" className="h-10 px-4 rounded-full bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white text-sm font-semibold shadow-brand group">
                        Buy Now
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating sparkles */}
              <motion.div animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/3 left-4 z-30 text-2xl">✨</motion.div>
              <motion.div animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute bottom-1/3 right-4 z-30 text-xl">⚡</motion.div>
            </motion.div>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="relative overflow-hidden border-y border-border/60 bg-gradient-to-r from-brand/5 via-flame/5 to-sky/5 py-3">
          <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="flex gap-8 whitespace-nowrap">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex gap-8 items-center">
                {[
                  { icon: Smartphone, text: "Latest Mobile Phones" },
                  { icon: WatchIcon, text: "Smart & Wrist Watches" },
                  { icon: Laptop, text: "Laptops & Accessories" },
                  { icon: Zap, text: "Fast Nationwide Delivery" },
                  { icon: ShieldCheck, text: "100% Genuine Products" },
                  { icon: Truck, text: "bKash • Nagad • Rocket" },
                  { icon: RefreshCw, text: "Easy Returns" },
                  { icon: Headphones, text: "24/7 Customer Support" },
                ].map((item, i) => (
                  <div key={`${dup}-${i}`} className="flex items-center gap-2 text-sm font-medium text-foreground/70">
                    <item.icon className="h-4 w-4 text-brand" /><span>{item.text}</span>
                    <span className="text-flame ml-4">•</span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="relative z-10 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { icon: Truck, title: "Fast Delivery", desc: "For our all orders", color: "text-brand", bg: "bg-brand/10" },
              { icon: RefreshCw, title: "Instant Returns", desc: "If goods have problems", color: "text-flame", bg: "bg-flame/10" },
              { icon: ShieldCheck, title: "Secure Payment", desc: "100% secure payment", color: "text-mint", bg: "bg-mint/10" },
              { icon: Headphones, title: "24/7 Support", desc: "Dedicated support team", color: "text-sky", bg: "bg-sky/10" },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-card rounded-2xl p-4 sm:p-6 shadow-card border border-border/60 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex items-center gap-3"
              >
                <div className={`inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl ${feature.bg} ${feature.color} group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-semibold text-foreground leading-tight">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed truncate">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP CATEGORIES OF THE MONTH */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">Browse Categories</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">Top Categories Of The Month</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {topCats.map((cat, i) => (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => navigate("shop", { category: cat.cat })}
                className="group relative overflow-hidden bg-card rounded-3xl border border-border/60 hover:border-brand/40 p-6 transition-all hover:-translate-y-1 hover:shadow-soft text-left"
              >
                <div className={`absolute -top-8 -right-8 h-28 w-28 rounded-full bg-gradient-to-br ${cat.gradient} opacity-60 group-hover:scale-150 transition-transform duration-500`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-5xl group-hover:scale-110 transition-transform duration-300 inline-block">{cat.emoji}</div>
                    <div className="h-9 w-9 rounded-full bg-secondary group-hover:bg-brand group-hover:text-white text-foreground flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">{cat.name}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.brands.map((brand) => (
                      <span key={brand} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-foreground/70">{brand}</span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* DEALS OF THE DAY */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-secondary/30 to-background">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Flame className="h-5 w-5 text-flame" fill="currentColor" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-flame">Ends in</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">Deals of the Day</h2>
            </div>
            <Button variant="outline" onClick={() => navigate("shop")} className="rounded-full border-border hover:bg-secondary text-sm font-medium group hidden sm:inline-flex">
              View All<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {deals.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PROMO BANNERS */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {/* Electrolux Washing Machine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600/90 to-teal-600/80 p-6 sm:p-8 min-h-[240px] flex flex-col justify-between group cursor-pointer hover:shadow-soft transition-all"
              onClick={() => navigate("shop", { category: "home-appliances" })}
            >
              <div className="absolute -bottom-8 -right-8 text-8xl opacity-30 group-hover:scale-110 transition-transform">🌀</div>
              <div className="relative z-10">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">Home Appliances</span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">Electrolux Washing Machine</h3>
              </div>
              <span className="relative z-10 mt-6 inline-flex items-center gap-2 self-start bg-white text-foreground font-medium text-sm px-5 py-2.5 rounded-full group-hover:gap-3 transition-all">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </span>
            </motion.div>
            {/* GoPro Camera */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-600/90 to-orange-600/80 p-6 sm:p-8 min-h-[240px] flex flex-col justify-between group cursor-pointer hover:shadow-soft transition-all"
              onClick={() => navigate("shop", { category: "cameras" })}
            >
              <div className="absolute -bottom-8 -right-8 text-8xl opacity-30 group-hover:scale-110 transition-transform">📷</div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-white/80">Cameras</span>
                  <Badge className="bg-white text-foreground border-0 text-[10px]">SALE 20% OFF</Badge>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">GoPro Camera</h3>
                <p className="text-sm text-white/85 mt-1">Capture every adventure</p>
              </div>
              <span className="relative z-10 mt-6 inline-flex items-center gap-2 self-start bg-white text-foreground font-medium text-sm px-5 py-2.5 rounded-full group-hover:gap-3 transition-all">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      {bestsellers.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex items-end justify-between gap-6 mb-8">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">Trending</span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">Best Sellers</h2>
              </div>
              <Button variant="outline" onClick={() => navigate("shop")} className="rounded-full border-border hover:bg-secondary text-sm font-medium group hidden sm:inline-flex">
                View All<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {bestsellers.slice(0, 4).map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BLOG PREVIEW */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">Latest</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">From Our Blog</h2>
            </div>
            <Button variant="outline" onClick={() => navigate("blog")} className="rounded-full border-border hover:bg-secondary text-sm font-medium group hidden sm:inline-flex">
              View All<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
            {recentBlogs.map((post, i) => (
              <motion.button
                key={post.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => navigate("blog-single", { blogId: post.id })}
                className="group bg-card rounded-2xl overflow-hidden border border-border/60 shadow-card hover:shadow-soft transition-all hover:-translate-y-1 flex flex-col text-left"
              >
                <div className={`relative h-44 bg-gradient-to-br ${post.gradient} flex items-center justify-center overflow-hidden`}>
                  <span className="text-6xl drop-shadow-lg group-hover:scale-110 transition-transform duration-500">{post.emoji}</span>
                  <Badge className="absolute top-3 left-3 bg-card/90 text-foreground border-0 text-[10px] font-semibold">{post.category}</Badge>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-muted-foreground mb-2">{post.date} by {post.author}</div>
                  <h3 className="font-display text-base font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-brand transition-colors">{post.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">{post.excerpt}</p>
                  <span className="mt-3 text-sm font-medium text-brand inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More<ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterSection />
    </>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand-dark to-flame p-8 sm:p-12 lg:p-16 shadow-brand"
        >
          <div className="absolute inset-0 bg-grid opacity-15" />
          <div className="absolute top-8 right-8 text-7xl opacity-20 select-none">📱</div>
          <div className="absolute bottom-8 left-8 text-5xl opacity-15 select-none">⚡</div>
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-sm font-medium text-white mb-5">
                <Zap className="h-4 w-4" /><span>Exclusive deals & tech news</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
                Join the Myflashfilebd community
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/90 max-w-lg text-pretty">
                Subscribe to get notified about flash deals, new arrivals, and exclusive gadget discounts.
              </p>
            </div>
            <div className="lg:justify-end">
              {subscribed ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white/95 backdrop-blur rounded-2xl p-6 text-center max-w-md mx-auto lg:ml-auto">
                  <div className="h-14 w-14 rounded-full bg-mint/15 text-mint flex items-center justify-center mx-auto mb-3">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-1">Subscribed! 🎉</h3>
                  <p className="text-sm text-muted-foreground">Thanks for joining! Watch your inbox for exclusive deals.</p>
                </motion.div>
              ) : (
                <form className="flex flex-col sm:flex-row gap-3 lg:justify-end" onSubmit={handleSubmit}>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address"
                    className="h-13 px-5 rounded-full bg-white/95 backdrop-blur text-foreground placeholder:text-muted-foreground border-0 outline-none focus:ring-4 focus:ring-white/30 min-w-0 sm:min-w-[280px] lg:min-w-[300px] text-sm font-medium" aria-label="Email address" />
                  <Button type="submit" className="h-13 px-7 rounded-full bg-foreground hover:bg-foreground/90 text-background text-sm font-semibold whitespace-nowrap">Subscribe Now</Button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
