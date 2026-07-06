// ===== Site Info (from myflashfilebd.com) =====
export const siteInfo = {
  name: "Myflashfilebd.com",
  tagline: "Your Ultimate Destination for the Latest Gadgets and Accessories",
  heroTitle: "Buy Mobile, Laptop & Smart Watch Online in Bangladesh",
  email: "info@myflashfilebd.com",
  website: "www.myflashfilebd.com",
  location: "Dhaka, Bangladesh",
  supportHours: "Saturday – Thursday, 9:00 AM – 8:00 PM (BST)",
  copyright: "©2026 All rights reserved by myflashfilebd.com",
  poweredBy: "markethrive.com",
  aboutBlurb:
    "Bangladesh's trusted online destination for the latest gadgets, electronics, and accessories. We are a passionate team of tech enthusiasts dedicated to bringing you the best products at the most competitive prices across Bangladesh.",
};

// ===== Trust badges =====
export const trustBadges = [
  { icon: "Truck", title: "Fast Delivery", desc: "For our all orders" },
  { icon: "RefreshCw", title: "Instant Returns", desc: "If goods have problems" },
  { icon: "ShieldCheck", title: "Secure Payment", desc: "100% secure payment" },
  { icon: "Headphones", title: "24/7 Support", desc: "Dedicated support team" },
];

// ===== Categories (from myflashfilebd.com nav) =====
export type Category = {
  id: string;
  name: string;
  desc: string;
  emoji: string;
  color: string;
  brands: string[];
};

export const categories: Category[] = [
  { id: "mobile-phones", name: "Mobile Phones", desc: "Latest smartphones", emoji: "📱", color: "from-blue-500/20 to-indigo-500/15", brands: ["i-Phone", "Vivo", "Oppo", "Realme", "Samsung"] },
  { id: "watches", name: "Watches", desc: "Smart & wrist watches", emoji: "⌚", color: "from-amber-500/20 to-orange-500/15", brands: ["Adimax", "Casio", "Citizen", "Colmi", "Curren", "Fossil", "Huawei", "Kospet", "Lasika", "Mibro", "Montrex", "Seiko", "Skmei", "Sonata", "Sveston", "Tissot", "Zeblaze"] },
  { id: "laptops", name: "Laptops", desc: "Top brands with warranty", emoji: "💻", color: "from-slate-500/20 to-zinc-500/15", brands: ["HP", "Walton", "Dell", "Lenovo", "ASUS"] },
  { id: "cameras", name: "Cameras", desc: "DSLR & action cameras", emoji: "📷", color: "from-rose-500/20 to-pink-500/15", brands: ["GoPro", "Canon", "Nikon"] },
  { id: "home-appliances", name: "Home Appliances", desc: "AC, fridge, washing machine", emoji: "🏠", color: "from-emerald-500/20 to-teal-500/15", brands: ["Electrolux", "Walton", "Samsung"] },
  { id: "tablets", name: "Tablets", desc: "Work & entertainment", emoji: "📟", color: "from-purple-500/20 to-violet-500/15", brands: ["Samsung", "Apple", "Lenovo"] },
  { id: "laptop-accessories", name: "Laptop Accessories", desc: "Add-ons for laptops", emoji: "⌨️", color: "from-cyan-500/20 to-blue-500/15", brands: ["Logitech", "HP", "Dell"] },
  { id: "phone-accessories", name: "Phone Accessories", desc: "Chargers, cases & more", emoji: "🔌", color: "from-orange-500/20 to-amber-500/15", brands: ["Anker", "Samsung", "Apple"] },
];

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}

// ===== Products (real products from myflashfilebd.com deals) =====
export type Product = {
  id: number;
  name: string;
  categoryId: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  emoji: string;
  gradient: string;
  tag?: string;
  badge?: string;
  featured?: "deals" | "popular" | "bestseller" | "new";
  brand?: string;
};

export const products: Product[] = [
  // === Deals of the day (real products from myflashfilebd.com) ===
  { id: 1, name: "Townsman Automatic Black Steel Watch", categoryId: "watches", brand: "Townsman", price: 29000, oldPrice: 30489, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-slate-700/30 to-zinc-700/20", tag: "-5%", featured: "deals" },
  { id: 2, name: "SKMEI 1787", categoryId: "watches", brand: "SKMEI", price: 1500, oldPrice: 1780, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-blue-600/30 to-indigo-600/20", tag: "-16%", featured: "deals" },
  { id: 3, name: "Colmi C61 Smart Watch", categoryId: "watches", brand: "Colmi", price: 2000, oldPrice: 2290, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-emerald-500/30 to-teal-500/20", tag: "-13%", featured: "deals" },
  { id: 4, name: "COLMI C60 Smart Watch", categoryId: "watches", brand: "Colmi", price: 2200, oldPrice: 2450, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-rose-500/30 to-pink-500/20", tag: "-10%", featured: "deals" },
  { id: 5, name: "Casio F91W Digital Watch – Best Price in Bangladesh", categoryId: "watches", brand: "Casio", price: 1500, oldPrice: 1750, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-amber-500/30 to-yellow-500/20", tag: "-14%", featured: "deals" },
  { id: 6, name: "Zeblaze GTS 3 Smart Watch", categoryId: "watches", brand: "Zeblaze", price: 1250, oldPrice: 1450, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-purple-500/30 to-violet-500/20", tag: "-14%", featured: "deals" },
  { id: 7, name: "Mibro Lite 2 Smart Watch", categoryId: "watches", brand: "Mibro", price: 6000, oldPrice: 6500, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-cyan-500/30 to-blue-500/20", tag: "-8%", featured: "deals" },
  { id: 8, name: "Tissot 1853 Watch", categoryId: "watches", brand: "Tissot", price: 35000, oldPrice: 48000, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-zinc-700/30 to-slate-700/20", tag: "-27%", featured: "deals" },
  { id: 9, name: "Seiko 5 Automatic 21 Jewels", categoryId: "watches", brand: "Seiko", price: 19450, oldPrice: 19650, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-stone-600/30 to-amber-700/20", tag: "-1%", featured: "deals" },
  { id: 10, name: "Kospet Tank T2 Smart Watch", categoryId: "watches", brand: "Kospet", price: 5400, oldPrice: 5800, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-orange-600/30 to-red-600/20", tag: "-7%", featured: "deals" },

  // === Hero/promo products ===
  { id: 11, name: "Fluence Minimal Speaker", categoryId: "home-appliances", brand: "Fluence", price: 1999, rating: 0, reviews: 0, emoji: "🔊", gradient: "from-indigo-500/30 to-purple-500/20", tag: "Price Drop", featured: "popular" },
  { id: 12, name: "GoPro Camera (SALE 20% OFF)", categoryId: "cameras", brand: "GoPro", price: 28500, oldPrice: 35600, rating: 0, reviews: 0, emoji: "📷", gradient: "from-rose-500/30 to-orange-500/20", tag: "-20%", featured: "popular" },
  { id: 13, name: "Electrolux Washing Machine", categoryId: "home-appliances", brand: "Electrolux", price: 45599, rating: 0, reviews: 0, emoji: "🌀", gradient: "from-emerald-500/30 to-teal-500/20", featured: "popular" },

  // === Mobile Phones ===
  { id: 14, name: "iPhone 15 Pro Max 256GB", categoryId: "mobile-phones", brand: "i-Phone", price: 159999, oldPrice: 165000, rating: 0, reviews: 0, emoji: "📱", gradient: "from-slate-500/30 to-zinc-500/20", tag: "-3%", featured: "bestseller" },
  { id: 15, name: "Samsung Galaxy S24 Ultra", categoryId: "mobile-phones", brand: "Samsung", price: 134999, rating: 0, reviews: 0, emoji: "📱", gradient: "from-blue-600/30 to-indigo-600/20", featured: "bestseller" },
  { id: 16, name: "Vivo V30 Pro", categoryId: "mobile-phones", brand: "Vivo", price: 44999, oldPrice: 46999, rating: 0, reviews: 0, emoji: "📱", gradient: "from-purple-500/30 to-violet-500/20", tag: "-4%", featured: "new" },
  { id: 17, name: "Oppo Reno 11 F 5G", categoryId: "mobile-phones", brand: "Oppo", price: 39999, rating: 0, reviews: 0, emoji: "📱", gradient: "from-emerald-500/30 to-green-500/20", featured: "new" },
  { id: 18, name: "Realme 12 Pro+ 5G", categoryId: "mobile-phones", brand: "Realme", price: 34999, oldPrice: 36999, rating: 0, reviews: 0, emoji: "📱", gradient: "from-yellow-500/30 to-amber-500/20", tag: "-5%", featured: "new" },

  // === Laptops ===
  { id: 19, name: "HP Pavilion 15 Laptop (i7, 16GB, 512GB SSD)", categoryId: "laptops", brand: "HP", price: 89999, oldPrice: 95000, rating: 0, reviews: 0, emoji: "💻", gradient: "from-blue-500/30 to-cyan-500/20", tag: "-5%", featured: "bestseller" },
  { id: 20, name: "ASUS VivoBook 15 (i5, 8GB, 256GB SSD)", categoryId: "laptops", brand: "ASUS", price: 62999, rating: 0, reviews: 0, emoji: "💻", gradient: "from-rose-500/30 to-pink-500/20", featured: "new" },
  { id: 21, name: "Dell Inspiron 14 (i5, 16GB, 512GB SSD)", categoryId: "laptops", brand: "Dell", price: 72999, oldPrice: 75000, rating: 0, reviews: 0, emoji: "💻", gradient: "from-slate-600/30 to-zinc-600/20", tag: "-3%", featured: "new" },
  { id: 22, name: "Lenovo IdeaPad Slim 3 (i3, 8GB, 256GB SSD)", categoryId: "laptops", brand: "Lenovo", price: 48999, rating: 0, reviews: 0, emoji: "💻", gradient: "from-indigo-500/30 to-purple-500/20", featured: "new" },
  { id: 23, name: "Walton Tamarind LX14 (i5, 8GB, 256GB SSD)", categoryId: "laptops", brand: "Walton", price: 44999, oldPrice: 46999, rating: 0, reviews: 0, emoji: "💻", gradient: "from-teal-500/30 to-emerald-500/20", tag: "-4%", featured: "new" },

  // === Extra watches ===
  { id: 24, name: "Huawei Watch GT 4", categoryId: "watches", brand: "Huawei", price: 18999, oldPrice: 19999, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-stone-500/30 to-amber-600/20", tag: "-5%", featured: "new" },
  { id: 25, name: "Fossil Gen 6 Smartwatch", categoryId: "watches", brand: "Fossil", price: 24500, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-orange-500/30 to-amber-600/20", featured: "new" },
  { id: 26, name: "Sonata Analog Watch", categoryId: "watches", brand: "Sonata", price: 1299, oldPrice: 1499, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-zinc-500/30 to-slate-500/20", tag: "-13%", featured: "new" },
  { id: 27, name: "Sveston Watch Price in Bangladesh", categoryId: "watches", brand: "Sveston", price: 4500, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-amber-600/30 to-yellow-700/20", featured: "new" },
  { id: 28, name: "Citizen Eco-Drive Watch", categoryId: "watches", brand: "Citizen", price: 18500, oldPrice: 19500, rating: 0, reviews: 0, emoji: "⌚", gradient: "from-slate-600/30 to-zinc-700/20", tag: "-5%", featured: "new" },

  // === Tablets ===
  { id: 29, name: "Samsung Galaxy Tab S9 FE", categoryId: "tablets", brand: "Samsung", price: 44999, rating: 0, reviews: 0, emoji: "📟", gradient: "from-blue-500/30 to-indigo-500/20", featured: "new" },
  { id: 30, name: "Apple iPad 10th Gen 64GB WiFi", categoryId: "tablets", brand: "Apple", price: 49999, oldPrice: 52000, rating: 0, reviews: 0, emoji: "📟", gradient: "from-zinc-400/30 to-slate-500/20", tag: "-4%", featured: "new" },

  // === Accessories ===
  { id: 31, name: "Logitech Wireless Mouse M331", categoryId: "laptop-accessories", brand: "Logitech", price: 899, oldPrice: 999, rating: 0, reviews: 0, emoji: "🖱️", gradient: "from-cyan-500/30 to-blue-500/20", tag: "-10%", featured: "new" },
  { id: 32, name: "Anker PowerPort III 65W Charger", categoryId: "phone-accessories", brand: "Anker", price: 3299, rating: 0, reviews: 0, emoji: "🔌", gradient: "from-orange-500/30 to-amber-500/20", featured: "new" },
];

export function getProductById(id: number) {
  return products.find((p) => p.id === id);
}
export function getProductsByCategory(categoryId: string) {
  return products.filter((p) => p.categoryId === categoryId);
}
export function getFeaturedProducts(featured: Product["featured"]) {
  return products.filter((p) => p.featured === featured);
}
export function getRelatedProducts(product: Product, limit = 4) {
  return products.filter((p) => p.id !== product.id && p.categoryId === product.categoryId).slice(0, limit);
}

// ===== Blog Posts (real from myflashfilebd.com) =====
export type BlogPost = {
  id: number;
  title: string;
  date: string;
  author: string;
  emoji: string;
  gradient: string;
  category: string;
  excerpt: string;
};

export const blogPosts: BlogPost[] = [
  { id: 1, title: "What Are Minase Watches Production Numbers Every Year? Complete Guide", date: "February 3, 2026", author: "lata akter", emoji: "⌚", gradient: "from-slate-600/30 to-zinc-600/20", category: "Watch", excerpt: "Minase is a boutique Japanese watch brand known for its exceptional craftsmanship and limited production numbers. In this complete guide, we explore Minase's annual production figures, what makes each timepiece unique, and why their limited output drives exclusivity and collector interest worldwide." },
  { id: 2, title: "The Complete Guide to Antique Audemars Piguet Watches — History, Authentication, Value & Care", date: "February 1, 2026", author: "lata akter", emoji: "🕰️", gradient: "from-amber-600/30 to-yellow-700/20", category: "Watch", excerpt: "Antique Audemars Piguet watches represent some of the finest horological craftsmanship in history. This comprehensive guide covers their rich history dating back to 1875, how to authenticate vintage pieces, current market values, and expert tips for caring for these prized investments." },
  { id: 3, title: "What Hand Does Your Watch Go On? The Complete Guide (2026)", date: "January 17, 2026", author: "lata akter", emoji: "🖐️", gradient: "from-blue-500/30 to-indigo-500/20", category: "Watch", excerpt: "Wondering which hand you should wear your watch on? This 2026 guide covers the traditional rules, cultural variations, practical considerations, and modern style preferences. Learn why most people wear watches on their non-dominant hand and when it's okay to break the rules." },
];

export function getBlogById(id: number) {
  return blogPosts.find((p) => p.id === id);
}

// ===== About Page Content (from myflashfilebd.com/about) =====
export const aboutContent = {
  whoWeAre: {
    title: "Who We Are",
    body: "Welcome to Myflashfilebd.com — Bangladesh's trusted online destination for the latest gadgets, electronics, and accessories. We are a passionate team of tech enthusiasts dedicated to bringing you the best products at the most competitive prices across Bangladesh. From smartphones and laptops to smart watches, cameras, home appliances, and more — we carefully curate every product to ensure quality, reliability, and value for money.",
  },
  mission: {
    title: "Our Mission",
    body: "Our mission is simple: to make technology accessible and affordable for everyone in Bangladesh. We believe that every person deserves access to the latest tech without breaking the bank. That's why we work hard every day to offer genuine products, honest reviews, and unbeatable deals.",
  },
  whatWeOffer: {
    title: "What We Offer",
    intro: "At Myflashfilebd.com, you'll find a wide range of products, including:",
    items: [
      { emoji: "📱", title: "Mobile Phones & Accessories", desc: "Latest smartphones and phone accessories at the best price in BD" },
      { emoji: "💻", title: "Laptops & Laptop Accessories", desc: "Top brands with warranty" },
      { emoji: "⌚", title: "Watches", desc: "Smart watches, wrist watches from Casio, SKMEI, Colmi, Zeblaze, Mibro & more" },
      { emoji: "📷", title: "Cameras", desc: "DSLR and action cameras, including GoPro" },
      { emoji: "🏠", title: "Home Appliances", desc: "AC, washing machines, refrigerators & more" },
      { emoji: "📟", title: "Tablets", desc: "Budget-friendly tablets for work and entertainment" },
    ],
  },
  whyChooseUs: {
    title: "Why Choose Us?",
    items: [
      { title: "100% Genuine Products", desc: "We source directly from trusted suppliers" },
      { title: "Best Price Guarantee", desc: "We offer the most competitive prices in Bangladesh" },
      { title: "Fast Delivery", desc: "Quick and reliable delivery across Bangladesh" },
      { title: "Secure Payment", desc: "100% safe and secure payment methods" },
      { title: "24/7 Customer Support", desc: "Our dedicated team is always ready to help" },
      { title: "Easy Returns", desc: "Hassle-free return policy if there's any issue with your order" },
    ],
  },
  blog: {
    title: "Our Blog",
    body: "Beyond shopping, we also run an informative blog where we publish in-depth product reviews, buying guides, tips & tricks, and the latest tech news. Our goal is to help you make smarter buying decisions.",
  },
  team: {
    title: "Our Team",
    body: "Myflashfilebd.com is run by a dedicated team of tech lovers based in Bangladesh. We are committed to continuously improving your shopping experience and bringing you the best the tech world has to offer.",
  },
  getInTouch: {
    title: "Get In Touch",
    body: "We'd love to hear from you! Whether you have a question about a product, need help with your order, or just want to say hello — we're here for you. Visit our Contact Page to reach us anytime.",
  },
  promise: {
    title: "Our Promise",
    body: "We are not just a store — we are your trusted tech partner. Every product we sell, every article we write, and every deal we offer is with one goal in mind: your satisfaction. Thank you for choosing Myflashfilebd.com — Your Ultimate Destination for the Latest Gadgets and Accessories.",
  },
};

// ===== Contact Page Content (from myflashfilebd.com/contact) =====
export const contactContent = {
  heroTitle: "We'd Love to Hear From You!",
  heroBody: "Have a question about a product? Need help with your order? Or want to say hello? Our friendly team at Myflashfilebd.com is always here to help you.",
  getInTouchTitle: "Get In Touch",
  getInTouchBody: "Please fill out the form below or reach us through any of the following:",
  info: [
    { label: "Email", value: siteInfo.email, icon: "Mail" },
    { label: "Website", value: siteInfo.website, icon: "Globe" },
    { label: "Location", value: siteInfo.location, icon: "MapPin" },
    { label: "Support Hours", value: siteInfo.supportHours, icon: "Clock" },
  ],
  sections: [
    { title: "For Order & Delivery Inquiries", body: "If you have placed an order and need an update, please have your Order ID ready when you contact us so we can assist you more quickly." },
    { title: "For Product Inquiries", body: "Looking for a specific product or want to know more about a gadget before buying? Feel free to ask — our tech experts are happy to help you make the right choice." },
    { title: "For Business & Partnership", body: "Interested in advertising, collaboration, or bulk orders? We'd love to explore opportunities together. Reach out to us via email, and our team will get back to you within 24–48 hours." },
  ],
  socialTitle: "Follow Us on Social Media",
  socialBody: "Stay updated with the latest products, deals, and tech news:",
  social: [
    { label: "Facebook", icon: "📘" },
    { label: "Instagram", icon: "📸" },
    { label: "YouTube", icon: "▶️" },
  ],
  note: "We aim to respond to all inquiries within 24 hours on business days. I appreciate your patience!",
};

// ===== Legal Content (verbatim from myflashfilebd.com) =====
export type LegalSection = { heading: string; body?: string; bullets?: string[] };
export type LegalDoc = {
  title: string;
  lastUpdated: string;
  intro?: string;
  sections: LegalSection[];
};

export const legalContent: Record<string, LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "March 2026",
    intro: "Welcome to Myflashfilebd.com. Your privacy is extremely important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website or make a purchase.",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you visit Myflashfilebd.com, we may collect the following information:",
        bullets: [
          "Personal Information — Name, email address, phone number, and delivery address when you place an order or register an account",
          "Payment Information — We do not store your payment details. All transactions are processed through secure, third-party payment gateways",
          "Device & Usage Data — IP address, browser type, pages visited, and time spent on our site (collected automatically via cookies and analytics tools)",
        ],
      },
      {
        heading: "2. How We Use Your Information",
        body: "We use the information we collect to:",
        bullets: [
          "Process and fulfill your orders",
          "Send order confirmation and delivery updates",
          "Respond to your customer service inquiries",
          "Improve our website, products, and services",
          "Send promotional offers and newsletters (only if you opt in)",
          "Comply with legal obligations",
        ],
      },
      {
        heading: "3. Cookies",
        body: "Myflashfilebd.com uses cookies to enhance your browsing experience. Cookies are small files stored on your device that help us: remember your preferences, understand how you use our site, show relevant advertisements via Google AdSense. You can control or disable cookies through your browser settings. However, disabling cookies may affect some features of our website.",
      },
      {
        heading: "Google AdSense & Third-Party Cookies",
        body: "We use Google AdSense to display advertisements on our site. Google may use cookies to serve ads based on your previous visits to our site or other websites. You can opt out of personalized advertising by visiting Google Ads Settings.",
      },
      {
        heading: "4. Third-Party Services",
        body: "We may share your information with trusted third parties only when necessary, including:",
        bullets: [
          "Payment processors — to complete your transactions",
          "Delivery partners — to ship your orders",
          "Google Analytics — to analyze website traffic",
          "Google AdSense — to display relevant ads",
        ],
      },
      {
        heading: "5. Data Security",
        body: "We take appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of internet transmission is 100% secure, and we cannot guarantee absolute security.",
      },
      {
        heading: "6. Children's Privacy",
        body: "Myflashfilebd.com is not directed at children under 13. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please get in touch with us immediately.",
      },
      {
        heading: "7. Your Rights",
        body: "You have the right to:",
        bullets: [
          "Access the personal data we hold about you",
          "Request correction of inaccurate data",
          "Request deletion of your personal data",
          "Opt out of marketing communications at any time",
        ],
      },
      {
        heading: "8. Changes to This Policy",
        body: "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date. We encourage you to review this page periodically.",
      },
      {
        heading: "9. Contact Us",
        body: "If you have any questions about this Privacy Policy, please get in touch with us through our Contact Page.",
      },
    ],
  },
  dmca: {
    title: "DMCA Policy",
    lastUpdated: "March 2026",
    intro: "Myflashfilebd.com respects the intellectual property rights of others and expects all users and content contributors to do the same. This DMCA (Digital Millennium Copyright Act) Policy explains how we handle copyright infringement claims related to content published on our website.",
    sections: [
      {
        heading: "1. Our Commitment",
        body: "We are committed to complying with the Digital Millennium Copyright Act (DMCA) and other applicable intellectual property laws. We will respond promptly to valid copyright infringement notices and take appropriate action, including removing or disabling access to infringing content.",
      },
      {
        heading: "2. Reporting Copyright Infringement",
        body: "If you believe that any content published on Myflashfilebd.com infringes upon your copyright, please submit a written DMCA Takedown Notice to us with the following information:",
        bullets: [
          "Your full legal name and contact information (email address, phone number, and mailing address)",
          "A description of the copyrighted work that you claim has been infringed",
          "The exact URL(s) on our website where the allegedly infringing content is located",
          "A statement that you have a good faith belief that the use of the material is not authorized by the copyright owner, its agent, or the law",
          "A statement that the information in your notice is accurate, and under penalty of perjury, that you are the copyright owner or authorized to act on behalf of the copyright owner",
          "Your electronic or physical signature",
        ],
      },
      {
        heading: "3. Where to Send Your DMCA Notice",
        body: "Please send your DMCA Takedown Notice to: Email: info@myflashfilebd.com | Website: www.myflashfilebd.com | Address: Dhaka, Bangladesh. We will acknowledge receipt of your notice and respond within 3–5 business days.",
      },
      {
        heading: "4. What Happens After We Receive a Notice",
        body: "Upon receiving a valid DMCA Takedown Notice, we will:",
        bullets: [
          "Review the complaint promptly and in good faith",
          "Remove or disable access to the allegedly infringing content",
          "Notify the user who posted the content about the takedown",
          "Keep a record of the notice for our files",
        ],
      },
      {
        heading: "5. Counter-Notice",
        body: "If you believe that content was removed from our website due to a mistake or misidentification, you may submit a Counter-Notice to us containing:",
        bullets: [
          "Your full name and contact information",
          "Identification of the content that was removed and its original location",
          "A statement under penalty of perjury that you have a good faith belief that the content was removed as a result of a mistake or misidentification",
          "Your consent to the jurisdiction of the courts of Bangladesh",
          "Your physical or electronic signature",
        ],
      },
      {
        heading: "6. Repeat Infringers",
        body: "Myflashfilebd.com has a strict policy against repeat copyright infringers. We reserve the right to permanently ban any user or contributor who repeatedly infringes on the intellectual property rights of others.",
      },
      {
        heading: "7. Original Content Policy",
        body: "All blog articles, product descriptions, images, and other content published by Myflashfilebd.com are either: Created by our in-house content team, Licensed for use from authorized sources, or Used under fair use principles with proper attribution. We do not intentionally publish content that violates any copyright laws.",
      },
      {
        heading: "8. Image & Media Credits",
        body: "Some images on our website may be sourced from product manufacturers, official brand websites, or royalty-free image platforms. If you believe any image on our site violates your copyright, please get in touch with us immediately, and we will take prompt action.",
      },
      {
        heading: "9. No Legal Advice",
        body: "This DMCA Policy is provided for informational purposes only and does not constitute legal advice. If you have specific legal concerns, we recommend consulting a qualified legal professional.",
      },
      {
        heading: "10. Changes to This Policy",
        body: "We reserve the right to modify this DMCA Policy at any time. Changes will be posted on this page with an updated date.",
      },
      {
        heading: "11. Contact Us",
        body: "For any copyright-related concerns or DMCA notices, please get in touch with us via our Contact Page or email us directly at info@myflashfilebd.com.",
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    lastUpdated: "March 2026",
    intro: "Thank you for visiting Myflashfilebd.com. Please read this disclaimer carefully before using our website.",
    sections: [
      {
        heading: "1. General Information",
        body: "The information provided on Myflashfilebd.com is for general informational and e-commerce purposes only. While we make every effort to keep the information accurate and up to date, we make no warranties or representations of any kind — express or implied — about the completeness, accuracy, reliability, or suitability of the information, products, or services found on this website.",
      },
      {
        heading: "2. Product Prices & Availability",
        bullets: [
          "All prices listed on our website are in Bangladeshi Taka (BDT) and are subject to change without prior notice",
          "Product availability is subject to stock and may change at any time",
          "We reserve the right to cancel any order in the event of a pricing error or stock unavailability",
          "Product images are for illustrative purposes only and may slightly differ from the actual product",
        ],
      },
      {
        heading: "3. Product Reviews & Blog Content",
        bullets: [
          "Reviews and blog articles published on Myflashfilebd.com are based on our own research and experience",
          "We strive to provide honest and unbiased content to help users make informed decisions",
          "Some blog posts may contain affiliate links or sponsored content — this will always be disclosed clearly",
        ],
      },
      {
        heading: "4. Third-Party Links",
        body: "Our website may contain links to third-party websites for your convenience and reference. These links do not signify our endorsement of those websites. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.",
      },
      {
        heading: "5. Google AdSense Advertising",
        body: "Myflashfilebd.com participates in the Google AdSense program. Google serves advertisements on our site and may use your browsing history or interests. We are not responsible for the content of these advertisements. For more information, please visit Google's Privacy Policy.",
      },
      {
        heading: "6. Limitation of Liability",
        body: "Myflashfilebd.com and its team members shall not be held liable for:",
        bullets: [
          "Any direct or indirect loss arising from the use of our website",
          "Errors or omissions in product descriptions or pricing",
          "Delays in delivery caused by third-party logistics partners",
          "Any technical issues, downtime, or data loss",
        ],
      },
      {
        heading: "7. Intellectual Property",
        body: "All content on Myflashfilebd.com — including text, images, logos, and graphics — is the property of Myflashfilebd.com unless otherwise stated. Unauthorized use, reproduction, or distribution of any content from this site is strictly prohibited.",
      },
      {
        heading: "8. Changes to This Disclaimer",
        body: "We reserve the right to update or modify this disclaimer at any time without prior notice. Your continued use of the website after any changes constitutes your acceptance of the revised disclaimer.",
      },
      {
        heading: "9. Contact Us",
        body: "If you have any questions or concerns about this disclaimer, please get in touch with us through our Contact Page.",
      },
    ],
  },
};

export function formatPrice(n: number) {
  return n.toLocaleString("en-US");
}
