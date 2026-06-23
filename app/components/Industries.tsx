"use client";
import { Utensils, Store, Scissors, Stethoscope, Wrench, Rocket } from "lucide-react";

const industries = [
  {
    icon: Utensils,
    name: "Restaurants & Cafes",
    desc: "Table billing, KOT (Kitchen Order Ticket) printing, ingredient inventory tracking, and QR menu ordering systems designed for busy dinner rushes."
  },
  {
    icon: Store,
    name: "Retail & Supermarkets",
    desc: "Barcode scanner integration, stock level alerts, purchase order logs, distributor details, and daily GST billing checkout grids."
  },
  {
    icon: Scissors,
    name: "Salons & Spas",
    desc: "Online appointment calendars, stylist assignment sheets, commission calculating, and automated SMS appointment confirmations."
  },
  {
    icon: Stethoscope,
    name: "Clinics & Laboratories",
    desc: "Patient appointment queues, doctor schedule tables, digital prescription PDFs, bill printing, and token display displays."
  },
  {
    icon: Wrench,
    name: "Local Service Providers",
    desc: "Lead capture booking forms, field operator assignment systems, auto-calculated invoices, and WhatsApp notification hooks."
  },
  {
    icon: Rocket,
    name: "Startups & SaaS Projects",
    desc: "Rapid database schema generation, secure user portals, API endpoint configuration, and subscription dashboard development."
  }
];

export default function Industries() {
  return (
    <section id="industries" style={{ padding: "100px 5%", background: "var(--bg-primary)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 60, textAlign: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)" }}>Industries Served</span>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 10, marginBottom: 16 }}>
            Custom software built for your industry
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 620, margin: "0 auto", lineHeight: 1.6 }}>
            We don't sell generic generic software. We customize each dashboard, database, and operational pipeline to fit the way your business actually runs.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div 
                key={ind.name} 
                style={{ 
                  background: "var(--bg-secondary)", 
                  border: "1px solid var(--border-color)", 
                  borderRadius: 12, 
                  padding: "28px", 
                  display: "flex",
                  gap: 18,
                  alignItems: "flex-start",
                  transition: "transform 0.2s ease-in-out"
                }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 6, background: "var(--glow)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={20} style={{ color: "var(--accent)" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "var(--text-primary)" }}>{ind.name}</h3>
                  <p style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.55 }}>{ind.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
