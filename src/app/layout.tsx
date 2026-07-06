import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Myflashfilebd.com — Buy Mobile, Laptop & Smart Watch Online in Bangladesh",
  description:
    "Explore top-brand gadgets & electronics at unbeatable prices. Browse phones, tablets, laptops, ACs, watches & more at Myflashfilebd — Bangladesh's trusted tech store.",
  keywords: [
    "buy mobile bangladesh",
    "laptop price bd",
    "smart watch bangladesh",
    "gadgets online bd",
    "myflashfilebd",
    "electronics bangladesh",
    "watch price bangladesh",
    "home appliances bd",
  ],
  authors: [{ name: "Myflashfilebd.com" }],
  openGraph: {
    title: "Myflashfilebd.com — Buy Mobile, Laptop & Smart Watch Online in Bangladesh",
    description:
      "Explore top-brand gadgets & electronics at unbeatable prices. Bangladesh's trusted tech store.",
    url: "https://myflashfilebd.com",
    siteName: "Myflashfilebd.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Myflashfilebd.com",
    description: "Your Ultimate Destination for the Latest Gadgets and Accessories",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
