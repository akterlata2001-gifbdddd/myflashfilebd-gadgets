"use client";

import { motion } from "framer-motion";
import {
  Home as HomeIcon, ChevronRight, Calendar, ArrowLeft, ArrowRight, Share2,
  Bookmark, Facebook, Twitter, Link2, User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "@/lib/store";
import { getBlogById, blogPosts, siteInfo } from "@/lib/data";

export function BlogSinglePage() {
  const navigate = useRouter((s) => s.navigate);
  const params = useRouter((s) => s.params);
  const post = getBlogById(params.blogId || 1);

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="text-6xl mb-4">📭</div>
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">Article not found</h1>
        <p className="text-muted-foreground mb-6">The article you&apos;re looking for doesn&apos;t exist.</p>
        <Button onClick={() => navigate("blog")} className="bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full">
          Back to Blog
        </Button>
      </div>
    );
  }

  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);
  if (related.length < 3) {
    const others = blogPosts.filter((p) => p.id !== post.id && p.category !== post.category).slice(0, 3 - related.length);
    related.push(...others);
  }

  const nextPost = blogPosts.find((p) => p.id > post.id) || blogPosts[0];
  const authorInitial = (post.author?.[0] || "M").toUpperCase();

  return (
    <div className="bg-gradient-to-b from-secondary/30 to-background min-h-screen">
      <div className="bg-card border-b border-border/60">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
            <button onClick={() => navigate("home")} className="hover:text-brand inline-flex items-center gap-1">
              <HomeIcon className="h-3 w-3" /> Home
            </button>
            <ChevronRight className="h-3 w-3" />
            <button onClick={() => navigate("blog")} className="hover:text-brand">Blog</button>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium line-clamp-1">{post.category}</span>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Badge className="bg-brand/15 text-brand border-0 mb-4">{post.category}</Badge>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight text-balance">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand to-brand-dark text-white flex items-center justify-center font-semibold text-xs">
                {authorInitial}
              </div>
              <span className="font-medium text-foreground">{post.author}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> {post.date}
            </span>
          </div>
        </motion.header>

        {/* Cover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`relative h-64 sm:h-80 lg:h-96 bg-gradient-to-br ${post.gradient} rounded-3xl overflow-hidden flex items-center justify-center mb-8`}
        >
          <span className="text-[160px] sm:text-[200px] drop-shadow-2xl select-none">{post.emoji}</span>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-6 right-6 h-32 w-32 rounded-full border-2 border-dashed border-foreground/20" />
            <div className="absolute bottom-6 left-6 h-20 w-20 rounded-full border-2 border-dashed border-foreground/15" />
          </div>
        </motion.div>

        {/* Share bar */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/60">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Share2 className="h-4 w-4" />
            <span>Share:</span>
            {[Facebook, Twitter, Link2].map((Icon, i) => (
              <button
                key={i}
                className="h-9 w-9 rounded-full bg-secondary hover:bg-gradient-to-r hover:from-brand hover:to-brand-dark hover:text-white text-foreground flex items-center justify-center transition-colors"
                aria-label="Share"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
          <button className="h-9 w-9 rounded-full bg-secondary hover:bg-gradient-to-r hover:from-brand hover:to-brand-dark hover:text-white text-foreground flex items-center justify-center transition-colors" aria-label="Bookmark">
            <Bookmark className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="prose prose-lg max-w-none">
          <p className="text-lg sm:text-xl text-foreground/80 leading-relaxed font-medium mb-6 first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:text-gradient-brand first-letter:mr-2 first-letter:float-left first-letter:leading-none">
            {post.excerpt}
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
            In this comprehensive guide, we explore everything you need to know about this topic.
            Whether you&apos;re a first-time buyer or an experienced shopper, you&apos;ll find valuable
            insights and practical tips to help you make the most of your purchase from {siteInfo.name}.
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-8 mb-4">
            Key Things to Know
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
            Understanding the fundamentals is crucial before making any purchase. Here are the most
            important considerations to keep in mind, especially when buying from online platforms
            like {siteInfo.name} that specialize in gadgets and electronics.
          </p>
          <ul className="space-y-3 my-6">
            {[
              "Always verify product authenticity and warranty coverage before purchasing — genuine products come with proper documentation.",
              "Check the brand and model specifications carefully to ensure they match your requirements and budget.",
              "Use secure payment methods like bKash, Nagad, Rocket, VISA, Mastercard, or Cash on Delivery for maximum protection.",
              "Keep your order confirmation and receipt — you may need it for customer support, returns, or warranty claims.",
              "For gadgets and electronics, double-check the delivery address and contact number to avoid delivery delays.",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-foreground/80">
                <span className="h-6 w-6 rounded-full bg-gradient-to-br from-brand/15 to-flame/15 text-brand flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-base leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-8 mb-4">
            Why Choose {siteInfo.name}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
            {siteInfo.name} is Bangladesh&apos;s trusted online destination for the latest gadgets,
            electronics, and accessories. We source directly from trusted suppliers to ensure 100%
            genuine products. Our dedicated support team is always ready to help, and we offer fast
            nationwide delivery with secure payment options.
          </p>
          <div className="bg-card rounded-2xl border border-border/60 p-6 my-8">
            <h3 className="font-display text-lg font-semibold text-foreground mb-3">Quick Summary</h3>
            <ul className="space-y-2">
              {[
                "100% genuine products sourced directly from trusted suppliers",
                "Secure payment via bKash, Nagad, Rocket, VISA, Mastercard, and COD",
                "Fast nationwide delivery across Bangladesh",
                "24/7 customer support and easy returns",
                "Best prices in Bangladesh on all products",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                  <span className="text-brand">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            For more information or to browse our full catalog of products, visit our shop. If you have
            any questions, feel free to contact us at <a href={`mailto:${siteInfo.email}`} className="text-brand hover:underline">{siteInfo.email}</a>.
          </p>
        </div>

        {/* Tags */}
        <div className="mt-10 pt-6 border-t border-border/60">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-foreground/70">Tags:</span>
            {[post.category, siteInfo.name.split(".")[0], "Bangladesh", "Gadgets"].map((tag) => (
              <button
                key={tag}
                onClick={() => navigate("blog")}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-gradient-to-r hover:from-brand hover:to-brand-dark hover:text-white text-foreground/70 transition-colors"
              >
                #{tag.replace(/\s+/g, "")}
              </button>
            ))}
          </div>
        </div>

        {/* Author box */}
        <div className="mt-8 bg-card rounded-2xl border border-border/60 p-6 flex items-start gap-4">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-brand to-brand-dark text-white flex items-center justify-center font-display font-bold text-lg shrink-0">
            {authorInitial}
          </div>
          <div>
            <div className="font-display text-lg font-semibold text-foreground">{post.author}</div>
            <div className="text-xs text-muted-foreground mb-2">Gadgets & Electronics Writer</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {siteInfo.name} is Bangladesh&apos;s trusted online destination for the latest gadgets
              and electronics. Follow our blog for in-depth reviews, buying guides, and the latest tech news.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("blog")}
            className="rounded-full border-border hover:bg-secondary"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            All Articles
          </Button>
          <Button
            onClick={() => navigate("blog-single", { blogId: nextPost.id })}
            className="bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full"
          >
            Next Article
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-12 bg-gradient-to-b from-background to-secondary/40">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-6 text-center">
              You might also enjoy
            </h2>
            <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
              {related.map((p, i) => (
                <motion.button
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  onClick={() => navigate("blog-single", { blogId: p.id })}
                  className="group bg-card rounded-2xl overflow-hidden border border-border/60 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 flex flex-col text-left"
                >
                  <div className={`relative h-44 bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}>
                    <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{p.emoji}</span>
                    <Badge className="absolute top-3 left-3 bg-card/90 text-foreground border-0 text-[10px]">{p.category}</Badge>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {p.date}
                    </div>
                    <h3 className="font-display text-base font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-brand transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">{p.excerpt}</p>
                    <span className="mt-3 text-sm font-medium text-brand inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
