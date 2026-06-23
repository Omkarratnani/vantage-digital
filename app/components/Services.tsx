"use client";
import { Laptop, CreditCard, Layers, Database, ShoppingBag, Zap } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Laptop,
    name: "Website Development",
    desc: "Custom marketing websites, landing pages, and business portals. Fast loading, built-in SEO, and responsive designs using modern frameworks like Next.js.",
    price: "Starting ₹8,000"
  },
  {
    icon: CreditCard,
    name: "POS Systems",
    desc: "Custom billing, real-time inventory tracking, table/seat management, and automated sales reporting. Tailored for restaurants, retail, and clubs.",
    price: "Starting ₹35,000"
  },
  {
    icon: Layers,
    name: "SaaS Products",
    desc: "Subscription-based multi-tenant software with role-based auth, dynamic dashboards, automated billing, and secure database architecture.",
    price: "Starting ₹60,000"
  },
  {
    icon: Database,
    name: "Custom Software",
    desc: "Tailor-made internal business tools, database management portals, CRM extensions, and admin dashboards optimized for your business operations.",
    price: "Starting ₹30,000"
  },
  {
    icon: ShoppingBag,
    name: "E-Commerce",
    desc: "High-speed storefronts with shopping cart flows, Razorpay/Stripe checkout, order status triggers, and automated inventory catalog management.",
    price: "Starting ₹25,000"
  },
  {
    icon: Zap,
    name: "Automation & Integrations",
    desc: "Eliminate manual data entry. Connect APIs, sync WhatsApp message alerts, automate invoices, and build custom webhooks for your workflows.",
    price: "Starting ₹10,000"
  }
];

export default function Services() {
  return (
    <section id="services" style={{ padding: "100px 5%", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 60 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)" }}>Services</span>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 10, marginBottom: 16 }}>
            Reliable software built for business operations
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 580, lineHeight: 1.6 }}>
            We write clean, production-ready code. No bloated page builders or templates. Just fast, custom systems designed to solve specific operational problems.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div 
                key={s.name} 
                style={{ 
                  background: "var(--bg-primary)", 
                  border: "1px solid var(--border-color)", 
                  borderRadius: 12, 
                  padding: "36px", 
                  display: "flex", 
                  flexDirection: "column", 
                  justifyContent: "space-between",
                  transition: "all 0.2s ease-in-out" 
                }}
              >
                <div>
                  <div style={{ width: 44, height: 44, borderRadius: 8, background: "var(--glow)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <Icon size={22} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: "var(--text-primary)" }}>{s.name}</h3>
                  <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 24 }}>{s.desc}</p>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)", borderTop: "1px solid var(--border-color)", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>Fixed Quote</span>
                  <span>{s.price}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
