"use client";
import { Check } from "lucide-react";

const pkgs = [
  {
    name: "Starter Website",
    price: "₹8,000",
    note: "one-time design fee",
    featured: false,
    features: [
      "5-page custom responsive site",
      "No templates used — custom design",
      "Domain and hosting configuration",
      "Contact form and lead routing",
      "SSL Certificate and SEO setup",
      "7 days post-launch adjustments"
    ]
  },
  {
    name: "Business Website",
    price: "₹25,000",
    note: "one-time setup fee",
    featured: true,
    features: [
      "Dynamic site with admin panel",
      "Custom SQL database (Postgres)",
      "Razorpay / Stripe payments",
      "Secure client auth systems",
      "Deploy to cloud server (VPS/AWS)",
      "30 days support & updates"
    ]
  },
  {
    name: "POS Setup",
    price: "₹45,000",
    note: "one-time system fee",
    featured: false,
    features: [
      "Billing terminal interface",
      "Ingredient / Stock tracking",
      "Local receipt printer sync",
      "Sales, GST and profit reports",
      "Multi-staff role permissions",
      "6 months maintenance retainer"
    ]
  },
  {
    name: "Custom Software",
    price: "Custom",
    note: "fixed quote after audit",
    featured: false,
    features: [
      "Bespoke system architecture",
      "CRM & workflow automation",
      "API integrations (WhatsApp, CRM)",
      "Legacy excel database migration",
      "Dedicated staging environment",
      "Custom service agreements"
    ]
  }
];

export default function Packages() {
  return (
    <section id="packages" style={{ padding: "100px 5%", background: "var(--bg-primary)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)" }}>Pricing</span>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 10, marginBottom: 16 }}>
            Fixed scope pricing, clear terms
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 500, margin: "0 auto", lineHeight: 1.6 }}>
            We quote fixed budgets based on project requirements. No surprise bills or hourly rollover rates.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
          {pkgs.map((p) => (
            <div 
              key={p.name} 
              style={{
                background: "var(--bg-secondary)",
                border: p.featured ? "2px solid var(--accent)" : "1px solid var(--border-color)",
                borderRadius: 12, 
                padding: "36px 28px", 
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: p.featured ? "0 10px 25px rgba(37,99,235,0.06)" : "none"
              }}
            >
              {p.featured && (
                <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "var(--accent)", color: "#fff", fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", padding: "4px 14px", borderRadius: 100 }}>
                  Most Popular
                </div>
              )}
              <div>
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--accent)", display: "block", marginBottom: 12 }}>{p.name}</span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
                  <span style={{ fontSize: 32, fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>{p.price}</span>
                </div>
                <span style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 28 }}>{p.note}</span>
                <ul style={{ listStyle: "none", marginBottom: 32 }}>
                  {p.features.map(f => (
                    <li key={f} style={{ fontSize: 13.5, color: "var(--text-secondary)", padding: "8px 0", display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <Check size={16} style={{ color: "var(--accent)", flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a 
                href="#contact" 
                style={{
                  display: "block", 
                  textAlign: "center", 
                  padding: "12px", 
                  borderRadius: 6,
                  fontSize: 14, 
                  fontWeight: 600, 
                  textDecoration: "none",
                  background: p.featured ? "var(--accent)" : "transparent",
                  color: p.featured ? "#fff" : "var(--text-primary)",
                  border: p.featured ? "1px solid var(--accent)" : "1px solid var(--border-color)",
                  transition: "all 0.2s"
                }}
                onMouseEnter={e => { 
                  const el = e.currentTarget as HTMLElement; 
                  el.style.background = "var(--accent-hover)"; 
                  el.style.color = "#fff"; 
                  el.style.borderColor = "var(--accent-hover)"; 
                }}
                onMouseLeave={e => { 
                  const el = e.currentTarget as HTMLElement; 
                  el.style.background = p.featured ? "var(--accent)" : "transparent"; 
                  el.style.color = p.featured ? "#fff" : "var(--text-primary)"; 
                  el.style.borderColor = p.featured ? "var(--accent)" : "var(--border-color)"; 
                }}
              >
                Inquire Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
