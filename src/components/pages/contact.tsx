"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home as HomeIcon, ChevronRight, Mail, Globe, MapPin, Clock, Send,
  Headphones, Package, ShoppingCart, Briefcase, Facebook, Youtube, Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "@/lib/store";
import { contactContent, siteInfo } from "@/lib/data";

const iconMap: Record<string, typeof Mail> = {
  Mail,
  Globe,
  MapPin,
  Clock,
};

const socialIconMap: Record<string, typeof Facebook> = {
  Facebook,
  Instagram,
  YouTube: Youtube,
};

export function ContactPage() {
  const navigate = useRouter((s) => s.navigate);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
    }, 4000);
  };

  const sectionIcons = [Package, ShoppingCart, Briefcase];

  return (
    <div className="bg-gradient-to-b from-secondary/30 to-background min-h-screen">
      <div className="bg-card border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
            <button onClick={() => navigate("home")} className="hover:text-brand inline-flex items-center gap-1">
              <HomeIcon className="h-3 w-3" /> Home
            </button>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">Contact</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            {contactContent.heroTitle}
          </h1>
          <p className="mt-2 text-base text-muted-foreground max-w-2xl">
            {contactContent.heroBody}
          </p>
        </div>
      </div>

      {/* Contact info cards */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              {contactContent.getInTouchTitle}
            </span>
            <p className="text-base text-muted-foreground">{contactContent.getInTouchBody}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactContent.info.map((info, i) => {
              const Icon = iconMap[info.icon] || Mail;
              const colors = ["bg-brand/15 text-brand", "bg-flame/15 text-flame", "bg-mint/15 text-mint", "bg-sky/15 text-sky"];
              const href = info.label === "Email"
                ? `mailto:${info.value}`
                : info.label === "Website"
                  ? `https://${info.value}`
                  : undefined;
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-card rounded-2xl border border-border/60 p-5 hover:shadow-soft hover:-translate-y-1 transition-all"
                >
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${colors[i % colors.length]} mb-3`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                    {info.label}
                  </div>
                  {href ? (
                    <a href={href} className="font-semibold text-foreground break-words hover:text-brand transition-colors">
                      {info.value}
                    </a>
                  ) : (
                    <div className="font-semibold text-foreground break-words">{info.value}</div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + inquiry sections */}
      <section className="py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Inquiry sections */}
            <div className="lg:col-span-2 space-y-4">
              {contactContent.sections.map((section, i) => {
                const Icon = sectionIcons[i] || Package;
                const colors = ["bg-brand/15 text-brand", "bg-flame/15 text-flame", "bg-mint/15 text-mint"];
                return (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="bg-card rounded-2xl border border-border/60 p-5"
                  >
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${colors[i % colors.length]} mb-3`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-foreground mb-1.5">{section.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{section.body}</p>
                  </motion.div>
                );
              })}

              {/* Social */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-card rounded-2xl border border-border/60 p-5"
              >
                <h3 className="font-display text-base font-semibold text-foreground mb-1">{contactContent.socialTitle}</h3>
                <p className="text-sm text-muted-foreground mb-4">{contactContent.socialBody}</p>
                <div className="flex gap-2">
                  {contactContent.social.map((s) => {
                    const Icon = socialIconMap[s.label] || Facebook;
                    return (
                      <button
                        key={s.label}
                        className="h-10 w-10 rounded-xl bg-secondary hover:bg-gradient-to-br hover:from-brand hover:to-brand-dark hover:text-white text-foreground flex items-center justify-center transition-colors"
                        aria-label={s.label}
                      >
                        <Icon className="h-4 w-4" />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-3xl border border-border/60 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand to-brand-dark text-white flex items-center justify-center shadow-brand">
                    <Send className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground">Send Us a Message</h2>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Your email address will not be published. Required fields are marked *
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-brand/15 to-mint/15 text-brand flex items-center justify-center mx-auto mb-4">
                      <Send className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                      Message Sent! 🎉
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium text-foreground">Name *</Label>
                        <Input
                          id="name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="mt-1.5 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-foreground">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1.5 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="01XXXXXXXXX"
                          className="mt-1.5 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject" className="text-sm font-medium text-foreground">Subject *</Label>
                        <select
                          id="subject"
                          required
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="mt-1.5 w-full px-3 py-2 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand/30"
                        >
                          {["General Inquiry", "Order & Delivery", "Product Question", "Business & Partnership", "Other"].map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-foreground">Message *</Label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about your issue or question..."
                        className="mt-1.5 w-full px-3 py-2 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand/30"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full h-12 bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full text-base font-medium shadow-brand"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">{contactContent.note}</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support banner */}
      <section className="py-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="bg-gradient-to-br from-brand/10 to-flame/10 rounded-3xl border border-border/60 p-8 text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-white mb-4 shadow-brand">
              <Headphones className="h-7 w-7" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-2">
              Need urgent help?
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
              Our support team is ready to assist with orders, products, and any technical questions.
              Reach us directly via email — we respond within 24 hours on business days.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={`mailto:${siteInfo.email}`}>
                <Button className="bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full px-7 shadow-brand">
                  <Mail className="h-4 w-4 mr-2" /> Email Us
                </Button>
              </a>
              <Button
                variant="outline"
                onClick={() => navigate("order-tracking")}
                className="rounded-full border-border hover:bg-secondary px-7"
              >
                <Package className="h-4 w-4 mr-2" /> Track Your Order
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              Support hours: {siteInfo.supportHours}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
