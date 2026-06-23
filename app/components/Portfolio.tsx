"use client";
import Image from "next/image";

const projects = [
  {
    name: "Snooker Club POS Terminal",
    tag: "Custom POS",
    desc: "A custom billing and table session management system designed for pool/snooker clubs. Automates time-based table calculation and handles snack sales, inventory control, and thermal invoice printing.",
    features: ["Real-time Session Timer", "GST Invoice Printing", "Local Database Sync"],
    img: "/hero_photo.png", // Or we can use hero_photo or a styled box. Let's use custom mock visual style.
    color: "var(--accent)"
  },
  {
    name: "SaaS Analytics Dashboard",
    tag: "SaaS Platform",
    desc: "A multi-tenant performance tracking application built for enterprise clients. Integrates secure user authentication, role-based dashboard view permissions, and PDF statement exports.",
    features: ["Razorpay Subscriptions", "Export Excel/PDF Reports", "SQL database backup"],
    img: "/saas.png",
    color: "#10b981"
  },
  {
    name: "Enterprise E-Commerce Engine",
    tag: "E-Commerce",
    desc: "High-speed storefront architecture with an advanced admin panel to manage stock, categorize items, route invoice alerts to customers' WhatsApp, and support multiple payment APIs.",
    features: ["Dynamic Inventory Sync", "WhatsApp Order Notifications", "SSL Secure Checkout"],
    img: "/Ecommerce.png",
    color: "#f59e0b"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" style={{ padding: "100px 5%", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 60 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)" }}>Case Studies</span>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 10, marginBottom: 16 }}>
            Reliable systems we have shipped
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 500, lineHeight: 1.6 }}>
            A detailed look at actual custom software and websites we designed and deployed for active businesses.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48 }}>
          {projects.map((p) => (
            <div 
              key={p.name} 
              style={{ 
                background: "var(--bg-primary)", 
                border: "1px solid var(--border-color)", 
                borderRadius: 16, 
                overflow: "hidden",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                boxShadow: "0 10px 30px rgba(0,0,0,0.02)"
              }}
            >
              {/* Product Preview Screenshot Shell */}
              <div style={{ background: "var(--bg-secondary)", borderRight: "1px solid var(--border-color)", display: "flex", flexDirection: "column" }}>
                {/* Mock Browser Top bar */}
                <div style={{ background: "var(--border-color)", height: 32, display: "flex", alignItems: "center", padding: "0 16px", gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#94a3b8" }} />
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#94a3b8" }} />
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#94a3b8" }} />
                  <div style={{ background: "var(--bg-primary)", fontSize: 10, color: "var(--text-secondary)", padding: "2px 24px", borderRadius: 4, marginLeft: 12, flexGrow: 0.8, textAlign: "center", maxHeight: 18, textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>
                    demo.vantagedigital.in/{p.tag.toLowerCase().replace(" ", "-")}
                  </div>
                </div>
                {/* Mock Screenshot Image */}
                <div style={{ padding: 24, display: "flex", alignItems: "center", justifyContent: "center", flexGrow: 1, minHeight: 280, position: "relative" }}>
                  <div style={{ position: "relative", width: "100%", height: "100%", minHeight: 240, borderRadius: 8, overflow: "hidden", border: "1px solid var(--border-color)" }}>
                    <Image 
                      src={p.img} 
                      alt={p.name} 
                      fill 
                      style={{ objectFit: "cover" }} 
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>

              {/* Product Text & Details */}
              <div style={{ padding: "40px 36px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: p.color, marginBottom: 8, display: "block" }}>
                  {p.tag}
                </span>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", marginBottom: 16, letterSpacing: "-0.01em" }}>
                  {p.name}
                </h3>
                <p style={{ fontSize: 14.5, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 28 }}>
                  {p.desc}
                </p>
                
                {/* Features List */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10, borderTop: "1px solid var(--border-color)", paddingTop: 24 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)", textTransform: "uppercase", letterSpacing: 0.5 }}>Core Implementations:</span>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                    {p.features.map(f => (
                      <span key={f} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 6, padding: "5px 12px", fontSize: 12, color: "var(--text-secondary)" }}>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
