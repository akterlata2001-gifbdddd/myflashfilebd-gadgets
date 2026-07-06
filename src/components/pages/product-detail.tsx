"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star, ShoppingBag, Heart, Truck, ShieldCheck, RefreshCw, ChevronRight,
  Minus, Plus, Home as HomeIcon, Check, Share2, Headphones, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter, useCart } from "@/lib/store";
import { getProductById, getRelatedProducts, getCategoryById, formatPrice } from "@/lib/data";
import { ProductCard } from "@/components/site/product-card";
import { cn } from "@/lib/utils";

export function ProductDetailPage() {
  const navigate = useRouter((s) => s.navigate);
  const params = useRouter((s) => s.params);
  const addItem = useCart((s) => s.addItem);
  const product = getProductById(params.productId || 1);

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "reviews" | "shipping">("description");
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">Product not found</h1>
        <p className="text-muted-foreground mb-6">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Button onClick={() => navigate("shop")} className="bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full">Back to Shop</Button>
      </div>
    );
  }

  const related = getRelatedProducts(product, 4);
  const category = getCategoryById(product.categoryId);

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, gradient: product.gradient, brand: product.brand }, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, gradient: product.gradient, brand: product.brand }, quantity);
    navigate("checkout");
  };

  return (
    <div className="bg-gradient-to-b from-secondary/30 to-background min-h-screen">
      <div className="bg-card border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
            <button onClick={() => navigate("home")} className="hover:text-brand inline-flex items-center gap-1"><HomeIcon className="h-3 w-3" /> Home</button>
            <ChevronRight className="h-3 w-3" />
            <button onClick={() => navigate("shop")} className="hover:text-brand">Shop</button>
            {category && (<><ChevronRight className="h-3 w-3" /><button onClick={() => navigate("shop", { category: category.id })} className="hover:text-brand">{category.name}</button></>)}
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className={cn("relative aspect-square rounded-3xl bg-gradient-to-br overflow-hidden flex items-center justify-center", product.gradient)}>
              {product.tag && <Badge className="absolute top-4 left-4 z-10 border-0 text-xs font-bold px-3 py-1.5 bg-flame text-white">{product.tag}</Badge>}
              <button onClick={() => setWishlisted(!wishlisted)} className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-card/90 backdrop-blur flex items-center justify-center shadow-soft hover:scale-110 transition-transform" aria-label="Add to wishlist">
                <Heart className={cn("h-5 w-5", wishlisted ? "fill-flame text-flame" : "text-muted-foreground")} />
              </button>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="text-[180px] sm:text-[220px] drop-shadow-2xl select-none">{product.emoji}</motion.div>
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 rounded-full border-2 border-dashed border-foreground/15" />
              </div>
            </motion.div>
          </div>

          <div>
            {category && (<div className="flex items-center gap-2 mb-2"><span className="text-lg">{category.emoji}</span><span className="text-xs font-semibold uppercase tracking-wider text-brand">{category.name}</span></div>)}
            {product.brand && <div className="text-sm font-medium text-flame uppercase tracking-wider mb-1">{product.brand}</div>}
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight leading-tight">{product.name}</h1>

            <div className="mt-3 flex items-center gap-4 flex-wrap">
              {product.reviews > 0 ? (
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">{[1, 2, 3, 4, 5].map((s) => (<Star key={s} className={cn("h-4 w-4", s <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-foreground/20")} />))}</div>
                  <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>
              ) : (<Badge className="bg-mint/15 text-mint border-0"><Check className="h-3 w-3 mr-1" /> New Arrival</Badge>)}
              <Badge className="bg-mint/15 text-mint border-0"><Check className="h-3 w-3 mr-1" /> In Stock</Badge>
            </div>

            <div className="mt-5 flex items-end gap-3">
              <span className="font-display text-3xl sm:text-4xl font-bold text-gradient-brand">৳{formatPrice(product.price)}</span>
              {product.oldPrice && (<><span className="text-lg text-muted-foreground line-through mb-1">৳{formatPrice(product.oldPrice)}</span><Badge className="bg-flame text-white border-0 mb-2">Save ৳{formatPrice(product.oldPrice - product.price)}</Badge></>)}
            </div>

            <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {product.name} — available at Myflashfilebd.com, Bangladesh&apos;s trusted online destination for the latest gadgets and electronics. 100% genuine product with warranty. Fast nationwide delivery.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-1 bg-card rounded-full border-2 border-border p-1.5 self-start">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-9 w-9 rounded-full bg-secondary hover:bg-brand hover:text-white text-foreground flex items-center justify-center transition-colors" aria-label="Decrease"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center font-display text-base font-semibold text-foreground">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="h-9 w-9 rounded-full bg-secondary hover:bg-brand hover:text-white text-foreground flex items-center justify-center transition-colors" aria-label="Increase"><Plus className="h-4 w-4" /></button>
              </div>
              <Button onClick={handleAddToCart} className={cn("flex-1 h-12 rounded-full text-sm font-medium transition-all shadow-brand", added ? "bg-mint hover:bg-mint text-white" : "bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white")}>
                {added ? (<><Check className="h-4 w-4 mr-2" /> Added to Cart!</>) : (<><ShoppingBag className="h-4 w-4 mr-2" /> Add to Cart</>)}
              </Button>
              <Button onClick={handleBuyNow} className="flex-1 h-12 rounded-full bg-flame hover:bg-flame/90 text-white text-sm font-medium shadow-flame"><Zap className="h-4 w-4 mr-2" fill="currentColor" />Buy Now</Button>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-border hover:bg-secondary" aria-label="Share"><Share2 className="h-4 w-4" /></Button>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: "Fast Delivery", sub: "Nationwide" },
                { icon: ShieldCheck, label: "100% Genuine", sub: "Warranty included" },
                { icon: RefreshCw, label: "Easy Returns", sub: "Hassle-free" },
              ].map((item) => (
                <div key={item.label} className="bg-card rounded-xl border border-border/60 p-3 text-center">
                  <item.icon className="h-5 w-5 text-brand mx-auto mb-1.5" />
                  <div className="text-xs font-semibold text-foreground">{item.label}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12 sm:mt-16">
          <div className="border-b border-border/60 flex gap-1 overflow-x-auto no-scrollbar">
            {[
              { id: "description" as const, label: "Description" },
              { id: "reviews" as const, label: `Reviews (${product.reviews})` },
              { id: "shipping" as const, label: "Delivery & Returns" },
            ].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn("relative px-4 sm:px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap", activeTab === tab.id ? "text-brand" : "text-muted-foreground hover:text-foreground")}>
                {tab.label}
                {activeTab === tab.id && <motion.div layoutId="activeProductTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand to-flame rounded-full" />}
              </button>
            ))}
          </div>

          <div className="py-6">
            {activeTab === "description" && (
              <div className="max-w-3xl space-y-4">
                <p className="text-foreground/80 leading-relaxed text-base"><span className="font-semibold text-foreground">{product.name}</span>{category && <> — part of our <span className="text-brand font-medium">{category.name}</span> category.</>}</p>
                <p className="text-muted-foreground leading-relaxed text-base">Myflashfilebd.com is Bangladesh&apos;s trusted online destination for the latest gadgets, electronics, and accessories. We source directly from trusted suppliers to ensure 100% genuine products. This product comes with warranty and fast nationwide delivery.</p>
                <div className="bg-card rounded-2xl p-5 mt-4 border border-border/60">
                  <h3 className="font-display text-base font-semibold text-foreground mb-3">Product Details</h3>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    {category && <div className="flex items-center gap-2"><span className="text-muted-foreground">Category:</span><span className="font-medium text-foreground">{category.name}</span></div>}
                    {product.brand && <div className="flex items-center gap-2"><span className="text-muted-foreground">Brand:</span><span className="font-medium text-foreground">{product.brand}</span></div>}
                    <div className="flex items-center gap-2"><span className="text-muted-foreground">Product ID:</span><span className="font-medium text-foreground font-mono text-xs">#{product.id.toString().padStart(6, "0")}</span></div>
                    <div className="flex items-center gap-2"><span className="text-muted-foreground">Availability:</span><span className="font-medium text-mint">In Stock</span></div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">For more info, contact us at <a href="mailto:info@myflashfilebd.com" className="text-brand hover:underline">info@myflashfilebd.com</a>.</p>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="max-w-3xl">
                {product.reviews > 0 ? (
                  <div className="bg-card rounded-2xl border border-border/60 p-5 flex flex-col sm:flex-row gap-6 items-center">
                    <div className="text-center"><div className="font-display text-5xl font-bold text-gradient-brand">{product.rating}</div><div className="flex items-center gap-0.5 my-2">{[1, 2, 3, 4, 5].map((s) => (<Star key={s} className={cn("h-4 w-4", s <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-foreground/20")} />))}</div><div className="text-xs text-muted-foreground">{product.reviews} reviews</div></div>
                  </div>
                ) : (
                  <div className="bg-card rounded-2xl border border-border/60 p-8 text-center"><div className="text-4xl mb-3">📝</div><h3 className="font-display text-lg font-semibold text-foreground mb-1">No reviews yet</h3><p className="text-sm text-muted-foreground">Be the first to review this product!</p></div>
                )}
              </div>
            )}
            {activeTab === "shipping" && (
              <div className="max-w-3xl space-y-4">
                <div className="bg-card rounded-2xl border border-border/60 p-5"><div className="flex items-start gap-3"><Truck className="h-5 w-5 text-brand mt-0.5 shrink-0" /><div><h3 className="font-display text-base font-semibold text-foreground mb-1">Fast Nationwide Delivery</h3><p className="text-sm text-muted-foreground leading-relaxed">We deliver across Bangladesh through trusted courier services. Dhaka deliveries typically within 1–2 business days, other districts 2–4 business days.</p></div></div></div>
                <div className="bg-card rounded-2xl border border-border/60 p-5"><div className="flex items-start gap-3"><RefreshCw className="h-5 w-5 text-flame mt-0.5 shrink-0" /><div><h3 className="font-display text-base font-semibold text-foreground mb-1">Easy Returns Policy</h3><p className="text-sm text-muted-foreground leading-relaxed">Hassle-free return policy if there&apos;s any issue with your order. Contact us within 24 hours of delivery for a full refund or replacement.</p></div></div></div>
                <div className="bg-card rounded-2xl border border-border/60 p-5"><div className="flex items-start gap-3"><ShieldCheck className="h-5 w-5 text-mint mt-0.5 shrink-0" /><div><h3 className="font-display text-base font-semibold text-foreground mb-1">100% Secure Payment</h3><p className="text-sm text-muted-foreground leading-relaxed">All transactions processed through secure SSL-encrypted gateways. We accept bKash, Nagad, Rocket, VISA, Mastercard, and Cash on Delivery.</p></div></div></div>
                <div className="bg-card rounded-2xl border border-border/60 p-5"><div className="flex items-start gap-3"><Headphones className="h-5 w-5 text-sky mt-0.5 shrink-0" /><div><h3 className="font-display text-base font-semibold text-foreground mb-1">24/7 Customer Support</h3><p className="text-sm text-muted-foreground leading-relaxed">Our dedicated support team is always ready to help. Contact us at info@myflashfilebd.com. Support hours: Saturday – Thursday, 9:00 AM – 8:00 PM (BST).</p></div></div></div>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-6">Related Products</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">{related.map((p, i) => (<ProductCard key={p.id} product={p} index={i} />))}</div>
          </div>
        )}
      </div>
    </div>
  );
}
