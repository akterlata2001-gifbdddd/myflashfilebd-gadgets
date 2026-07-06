"use client";

import { motion } from "framer-motion";
import { Home, Search, Zap, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, type PageId, type RouteParams } from "@/lib/store";
import { siteInfo } from "@/lib/data";

export function NotFoundPage() {
  const navigate = useRouter((s) => s.navigate);

  const quickLinks: { label: string; page: PageId; params?: RouteParams }[] = [
    { label: "Shop All", page: "shop" },
    { label: "📱 Mobile Phones", page: "shop", params: { category: "mobile-phones" } },
    { label: "⌚ Watches", page: "shop", params: { category: "watches" } },
    { label: "💻 Laptops", page: "shop", params: { category: "laptops" } },
    { label: "📷 Cameras", page: "shop", params: { category: "cameras" } },
    { label: "Blog", page: "blog" },
    { label: "About", page: "about" },
    { label: "Contact", page: "contact" },
    { label: "Order Tracking", page: "order-tracking" },
  ];

  return (
    <div className="bg-gradient-to-b from-secondary/30 to-background min-h-screen flex items-center justify-center bg-grid">
      <div className="mx-auto max-w-xl px-4 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="relative inline-block mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-[140px] sm:text-[180px] leading-none"
          >
            📱
          </motion.div>
          <div className="absolute -top-2 -right-4 h-12 w-12 rounded-full bg-gradient-to-br from-brand to-flame flex items-center justify-center text-white font-display font-bold text-xl rotate-12 shadow-brand">
            ?
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="font-display text-6xl sm:text-7xl font-bold text-gradient-brand tracking-tight">
            404
          </h1>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-3 mb-3">
            Page Not Found
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto mb-8">
            Looks like this page took a wrong turn in our gadget catalogue. Let&apos;s get you back on track!
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => navigate("home")}
              className="bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full px-7 group shadow-brand"
            >
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("shop")}
              className="rounded-full border-border hover:bg-secondary px-7"
            >
              <Search className="h-4 w-4 mr-2" />
              Browse Products
            </Button>
          </div>

          <div className="mt-10 pt-8 border-t border-border/40">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Quick Links</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => navigate(link.page, link.params)}
                  className="text-sm px-4 py-2 rounded-full bg-card border border-border/60 text-muted-foreground hover:text-brand hover:border-brand/40 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-border/40 text-center">
            <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5 justify-center">
              <Zap className="h-3 w-3 text-flame" />
              Need help? Email us at <a href={`mailto:${siteInfo.email}`} className="text-brand hover:underline font-medium">{siteInfo.email}</a>
            </p>
            <button
              onClick={() => navigate("home")}
              className="mt-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-brand transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Return to homepage
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
