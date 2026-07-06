"use client";

import { motion } from "framer-motion";
import {
  Home as HomeIcon, ChevronRight, Heart, Zap, Truck, ShieldCheck, Users, Target,
  Sparkles, Check, Mail, BookOpen, Award, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/lib/store";
import { aboutContent, siteInfo } from "@/lib/data";

export function AboutPage() {
  const navigate = useRouter((s) => s.navigate);

  return (
    <div className="bg-gradient-to-b from-secondary/30 to-background min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <button onClick={() => navigate("home")} className="hover:text-brand inline-flex items-center gap-1">
              <HomeIcon className="h-3 w-3" /> Home
            </button>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">About</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 bg-grid">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-brand/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-flame/15 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 border border-brand/30 px-4 py-1.5 text-sm font-medium text-brand mb-5">
                <Heart className="h-4 w-4 text-flame" />
                {siteInfo.tagline}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight text-balance">
                {aboutContent.whoWeAre.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
                {aboutContent.whoWeAre.body}
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => navigate("shop")}
                  className="bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full px-7 group shadow-brand"
                >
                  <Zap className="h-4 w-4 mr-2" fill="currentColor" />
                  Explore Products
                  <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("contact")}
                  className="rounded-full border-border hover:bg-secondary px-7"
                >
                  Get in Touch
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[380px] sm:h-[440px]"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] rounded-full bg-gradient-to-br from-brand/30 to-flame/20 shadow-brand" />
                <div className="absolute h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] rounded-full border-2 border-dashed border-brand/30 animate-[spin_60s_linear_infinite]" />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[140px] sm:text-[180px] drop-shadow-2xl"
              >
                📱
              </motion.div>
              {[
                { emoji: "⌚", pos: "top-4 right-4", delay: 0.5 },
                { emoji: "💻", pos: "bottom-4 left-4", delay: 0.8 },
                { emoji: "📷", pos: "bottom-12 right-2", delay: 1.2 },
                { emoji: "📟", pos: "top-12 left-2", delay: 1.5 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -8, 0], rotate: [0, i % 2 === 0 ? 5 : -5, 0] }}
                  transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: item.delay }}
                  className={`absolute ${item.pos}`}
                >
                  <div className="bg-card rounded-2xl p-3 shadow-card border border-border/40">
                    <span className="text-3xl">{item.emoji}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-3xl border border-border/60 p-8 sm:p-10 flex flex-col sm:flex-row gap-6 items-start"
          >
            <div className="h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-brand/15 to-flame/15 text-brand flex items-center justify-center">
              <Target className="h-7 w-7" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-tight mb-3">
                {aboutContent.mission.title}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {aboutContent.mission.body}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-secondary/40">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-flame mb-3">
              Our Products
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              {aboutContent.whatWeOffer.title}
            </h2>
            <p className="mt-3 text-base text-muted-foreground">{aboutContent.whatWeOffer.intro}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {aboutContent.whatWeOffer.items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="bg-card rounded-2xl border border-border/60 p-6 flex gap-4 hover:shadow-soft transition-shadow"
              >
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-brand/15 to-flame/15 flex items-center justify-center text-3xl">
                  {item.emoji}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              Why {siteInfo.name}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
              {aboutContent.whyChooseUs.title}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {aboutContent.whyChooseUs.items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="bg-card rounded-2xl border border-border/60 p-6 hover:shadow-soft transition-shadow"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand/15 to-flame/15 text-brand mb-4">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog + Team + Get In Touch — combined info section */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-secondary/40">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl border border-border/60 p-6"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sky/15 text-sky mb-4">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{aboutContent.blog.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{aboutContent.blog.body}</p>
              <Button
                variant="outline"
                onClick={() => navigate("blog")}
                className="rounded-full border-border hover:bg-secondary"
              >
                Read Our Blog <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-2xl border border-border/60 p-6"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{aboutContent.team.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{aboutContent.team.body}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card rounded-2xl border border-border/60 p-6"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-flame/15 text-flame mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{aboutContent.getInTouch.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{aboutContent.getInTouch.body}</p>
              <Button
                variant="outline"
                onClick={() => navigate("contact")}
                className="rounded-full border-border hover:bg-secondary"
              >
                Contact Page <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Promise CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand-dark to-flame p-8 sm:p-12 text-center shadow-brand"
          >
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="relative">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur text-white mb-5">
                <Award className="h-7 w-7" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                {aboutContent.promise.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/90 max-w-2xl mx-auto text-pretty leading-relaxed">
                {aboutContent.promise.body}
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => navigate("shop")}
                  className="bg-white text-brand hover:bg-white/90 rounded-full px-7 font-semibold"
                >
                  Start Shopping
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("contact")}
                  className="bg-white/10 backdrop-blur text-white border-white/30 hover:bg-white/20 rounded-full px-7"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Truck, label: "Fast Delivery", sub: "Nationwide" },
              { icon: ShieldCheck, label: "100% Genuine", sub: "Warranty included" },
              { icon: Sparkles, label: "Best Prices", sub: "In Bangladesh" },
              { icon: Heart, label: "24/7 Support", sub: "Always here to help" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card rounded-2xl border border-border/60 p-5 text-center"
              >
                <item.icon className="h-6 w-6 text-brand mx-auto mb-2" />
                <div className="text-sm font-semibold text-foreground">{item.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{item.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
