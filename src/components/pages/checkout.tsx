"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home as HomeIcon, ChevronRight, CreditCard, Truck, MapPin, User, Lock, Check,
  ArrowRight, Banknote, ShieldCheck, Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useCart, useRouter } from "@/lib/store";
import { formatPrice, siteInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

type PaymentMethod = "cod" | "bkash" | "nagad" | "rocket" | "card";

export function CheckoutPage() {
  const navigate = useRouter((s) => s.navigate);
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.subtotal());
  const clearCart = useCart((s) => s.clearCart);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bkash");
  const [submitted, setSubmitted] = useState(false);
  const [orderNumber] = useState(() => `MFF${Math.floor(100000 + Math.random() * 900000)}`);

  const deliveryFee = subtotal > 0 ? (subtotal >= 5000 ? 0 : 120) : 0;
  const total = subtotal + deliveryFee;

  if (items.length === 0 && !submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="font-display text-2xl font-semibold text-foreground mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Add some products before checking out.</p>
        <Button onClick={() => navigate("shop")} className="bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full">
          Browse Products
        </Button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="bg-gradient-to-b from-secondary/30 to-background min-h-screen flex items-center">
        <div className="mx-auto max-w-xl px-4 py-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="bg-card rounded-3xl border border-border/60 p-8 sm:p-10 text-center shadow-soft"
          >
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-brand/15 to-mint/15 text-brand flex items-center justify-center mx-auto mb-5">
              <Check className="h-10 w-10" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Order Placed Successfully! 🎉
            </h1>
            <p className="text-muted-foreground mb-5">
              Thank you for shopping with {siteInfo.name}. We&apos;ve received your order and will contact you shortly to confirm delivery details.
            </p>
            <div className="bg-secondary/60 rounded-xl p-4 mb-6">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Order Number</div>
              <div className="font-display text-xl font-bold text-gradient-brand">{orderNumber}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-left mb-6">
              <div className="bg-secondary/40 rounded-xl p-3">
                <div className="text-xs text-muted-foreground">Total Amount</div>
                <div className="font-display text-lg font-bold text-foreground">৳{formatPrice(total)}</div>
              </div>
              <div className="bg-secondary/40 rounded-xl p-3">
                <div className="text-xs text-muted-foreground">Payment Method</div>
                <div className="font-semibold text-foreground text-sm mt-1">
                  {paymentMethod === "cod" ? "Cash on Delivery" : paymentMethod === "bkash" ? "bKash" : paymentMethod === "nagad" ? "Nagad" : paymentMethod === "rocket" ? "Rocket" : "Card"}
                </div>
              </div>
            </div>
            <div className="bg-brand/5 border border-brand/15 rounded-xl p-4 mb-6 text-left">
              <div className="flex items-start gap-2.5">
                <Truck className="h-4 w-4 text-brand mt-0.5 shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Estimated delivery:</span> Dhaka 1–2 business days, other districts 2–4 business days. Our team will call you to confirm before dispatch.
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => { clearCart(); navigate("home"); }}
                className="flex-1 bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full"
              >
                Back to Home
              </Button>
              <Button
                variant="outline"
                onClick={() => { clearCart(); navigate("shop"); }}
                className="flex-1 rounded-full border-border hover:bg-secondary"
              >
                Continue Shopping
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const paymentMethods: { id: PaymentMethod; label: string; desc: string; icon: typeof CreditCard; badge?: string }[] = [
    { id: "bkash", label: "bKash", desc: "Mobile wallet payment", icon: CreditCard, badge: "Popular" },
    { id: "nagad", label: "Nagad", desc: "Mobile wallet payment", icon: CreditCard },
    { id: "rocket", label: "Rocket", desc: "Mobile wallet payment", icon: CreditCard },
    { id: "card", label: "Credit/Debit Card", desc: "VISA, Mastercard", icon: CreditCard },
    { id: "cod", label: "Cash on Delivery", desc: "Pay when delivered", icon: Banknote },
  ];

  return (
    <div className="bg-gradient-to-b from-secondary/30 to-background min-h-screen">
      <div className="bg-card border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <button onClick={() => navigate("home")} className="hover:text-brand inline-flex items-center gap-1">
              <HomeIcon className="h-3 w-3" /> Home
            </button>
            <ChevronRight className="h-3 w-3" />
            <button onClick={() => navigate("cart")} className="hover:text-brand">Cart</button>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">Checkout</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight mt-3">
            Checkout
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
            window.scrollTo({ top: 0 });
          }}
          className="grid lg:grid-cols-3 gap-8"
        >
          <div className="lg:col-span-2 space-y-6">
            {/* Contact info */}
            <div className="bg-card rounded-2xl border border-border/60 p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-9 w-9 rounded-xl bg-brand/15 text-brand flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">Contact Information</h2>
                  <p className="text-xs text-muted-foreground">We&apos;ll use this to confirm your order</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-sm font-medium text-foreground">First Name *</Label>
                  <Input id="firstName" required placeholder="Rahim" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-sm font-medium text-foreground">Last Name *</Label>
                  <Input id="lastName" required placeholder="Uddin" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number *</Label>
                  <Input id="phone" required type="tel" placeholder="01XXXXXXXXX" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-foreground">Email Address *</Label>
                  <Input id="email" required type="email" placeholder="you@example.com" className="mt-1.5 rounded-xl" />
                </div>
              </div>
            </div>

            {/* Shipping address */}
            <div className="bg-card rounded-2xl border border-border/60 p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-9 w-9 rounded-xl bg-flame/15 text-flame flex items-center justify-center">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">Shipping Address</h2>
                  <p className="text-xs text-muted-foreground">Where should we deliver your order?</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="address" className="text-sm font-medium text-foreground">Street Address *</Label>
                  <Input id="address" required placeholder="House #, Road #, Area" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="city" className="text-sm font-medium text-foreground">City / District *</Label>
                  <Input id="city" required placeholder="Dhaka" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="area" className="text-sm font-medium text-foreground">Thana / Area</Label>
                  <Input id="area" placeholder="e.g. Mirpur, Dhanmondi" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="postal" className="text-sm font-medium text-foreground">Postal Code</Label>
                  <Input id="postal" placeholder="1207" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="notes" className="text-sm font-medium text-foreground">Delivery Notes</Label>
                  <Input id="notes" placeholder="Optional" className="mt-1.5 rounded-xl" />
                </div>
              </div>
            </div>

            {/* Payment method */}
            <div className="bg-card rounded-2xl border border-border/60 p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-9 w-9 rounded-xl bg-mint/15 text-mint flex items-center justify-center">
                  <CreditCard className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">Payment Method</h2>
                  <p className="text-xs text-muted-foreground">Choose how you want to pay</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={cn(
                      "relative flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left",
                      paymentMethod === method.id
                        ? "border-brand bg-brand/5"
                        : "border-border hover:border-border/80"
                    )}
                  >
                    <div className={cn(
                      "h-10 w-10 rounded-xl flex items-center justify-center",
                      paymentMethod === method.id ? "bg-gradient-to-r from-brand to-brand-dark text-white" : "bg-secondary text-foreground"
                    )}>
                      <method.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground text-sm">{method.label}</div>
                      <div className="text-xs text-muted-foreground">{method.desc}</div>
                    </div>
                    {method.badge && (
                      <Badge className="bg-flame/15 text-flame border-0 text-[10px] absolute top-2 right-2">
                        {method.badge}
                      </Badge>
                    )}
                    <div className={cn(
                      "h-5 w-5 rounded-full border-2 flex items-center justify-center",
                      paymentMethod === method.id ? "border-brand bg-brand" : "border-border"
                    )}>
                      {paymentMethod === method.id && <Check className="h-3 w-3 text-white" />}
                    </div>
                  </button>
                ))}
              </div>

              {paymentMethod !== "cod" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 pt-4 border-t border-border/60"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <Label htmlFor="payNumber" className="text-sm font-medium text-foreground">
                        {paymentMethod === "card" ? "Card Number" : `${paymentMethod === "bkash" ? "bKash" : paymentMethod === "nagad" ? "Nagad" : "Rocket"} Number`}
                      </Label>
                      <Input id="payNumber" placeholder={paymentMethod === "card" ? "0000 0000 0000 0000" : "01XXXXXXXXX"} className="mt-1.5 rounded-xl" />
                    </div>
                    {paymentMethod === "card" && (
                      <>
                        <div>
                          <Label htmlFor="exp" className="text-sm font-medium text-foreground">Expiry Date</Label>
                          <Input id="exp" placeholder="MM/YY" className="mt-1.5 rounded-xl" />
                        </div>
                        <div>
                          <Label htmlFor="cvv" className="text-sm font-medium text-foreground">CVV</Label>
                          <Input id="cvv" placeholder="123" className="mt-1.5 rounded-xl" />
                        </div>
                      </>
                    )}
                    {paymentMethod !== "card" && (
                      <div className="sm:col-span-2">
                        <Label htmlFor="trxId" className="text-sm font-medium text-foreground">Transaction ID (Optional)</Label>
                        <Input id="trxId" placeholder="If already paid, enter the TrxID" className="mt-1.5 rounded-xl" />
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-card rounded-2xl border border-border/60 p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto no-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className={`relative h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl`}>
                      {item.emoji}
                      <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-flame text-white text-[10px] font-bold flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-foreground line-clamp-2">{item.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">৳{formatPrice(item.price)} × {item.quantity}</div>
                    </div>
                    <div className="font-semibold text-foreground text-sm">
                      ৳{formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 py-4 border-t border-border/60 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">৳{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={deliveryFee === 0 ? "font-medium text-mint" : "font-medium text-foreground"}>
                    {deliveryFee === 0 ? "FREE" : `৳${formatPrice(deliveryFee)}`}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Truck className="h-3 w-3" /> Delivery time</span>
                  <span>1–4 business days</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-border/60 mb-5">
                <span className="font-display text-base font-semibold text-foreground">Total</span>
                <span className="font-display text-2xl font-bold text-gradient-brand">৳{formatPrice(total)}</span>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 text-white rounded-full text-base font-medium group shadow-brand"
              >
                <Lock className="h-4 w-4 mr-2" />
                Place Order
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <div className="mt-4 grid grid-cols-3 gap-2 text-[10px] text-muted-foreground text-center">
                <span className="inline-flex flex-col items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-mint" /> Secure
                </span>
                <span className="inline-flex flex-col items-center gap-1">
                  <Truck className="h-3.5 w-3.5 text-brand" /> Nationwide
                </span>
                <span className="inline-flex flex-col items-center gap-1">
                  <Headphones className="h-3.5 w-3.5 text-flame" /> 24/7
                </span>
              </div>

              <div className="mt-4 text-center text-xs text-muted-foreground">
                By placing your order, you agree to our{" "}
                <button type="button" onClick={() => navigate("disclaimer")} className="text-brand hover:underline">Disclaimer</button>
                {" "}and{" "}
                <button type="button" onClick={() => navigate("privacy")} className="text-brand hover:underline">Privacy Policy</button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
