"use client";
import { MessageCircle, ShieldCheck, MapPin, BadgeCheck, Clock, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 5% 80px", position: "relative", zIndex: 1 }}>
      {/* Title & Headline */}
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", marginBottom: 48 }}>
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ fontSize: "clamp(34px, 5vw, 60px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", color: "var(--text-primary)", marginBottom: 20 }}
        >
          Websites, POS systems, and software built for <span style={{ color: "var(--accent)" }}>growing businesses</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--text-secondary)", maxWidth: 720, margin: "0 auto 36px", lineHeight: 1.6 }}
        >
          We help retailers, restaurants, service businesses, and startups launch reliable digital systems — from fast websites to billing, inventory, dashboards, and SaaS platforms.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}
        >
          <a href="#contact" style={{ background: "var(--accent)", color: "#fff", padding: "14px 30px", borderRadius: 8, fontSize: 15, fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, transition: "background-color 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent)"; }}
          >
            Book Free Consultation
          </a>
          <a href="#portfolio" style={{ background: "var(--bg-secondary)", color: "var(--text-primary)", padding: "14px 30px", borderRadius: 8, fontSize: 15, fontWeight: 500, textDecoration: "none", border: "1px solid var(--border-color)", transition: "background-color 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--border-color)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--bg-secondary)"; }}
          >
            View Work
          </a>
        </motion.div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><ShieldCheck size={16} style={{ color: "var(--accent)" }} /> MSME Registered</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><MapPin size={16} style={{ color: "var(--accent)" }} /> Chennai-based</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><MessageCircle size={16} style={{ color: "var(--accent)" }} /> WhatsApp Support</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FileText size={16} style={{ color: "var(--accent)" }} /> Fixed Quote</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Clock size={16} style={{ color: "var(--accent)" }} /> Fast Delivery</span>
        </motion.div>
      </div>

      {/* Realistic Product Showcase Mockup (HTML/CSS layered dashboard components) */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        style={{ width: "100%", maxWidth: 1000, margin: "0 auto", position: "relative", minHeight: 480, display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        {/* Main Base Card: The Inventory & Sales Dashboard */}
        <div style={{
          width: "100%", maxWidth: 840, background: "var(--bg-secondary)", border: "1px solid var(--border-color)",
          borderRadius: 16, padding: "24px 32px", boxShadow: "0 20px 40px rgba(0,0,0,0.06)", position: "relative",
          zIndex: 2, display: "flex", flexDirection: "column", gap: 24
        }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: 16 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>Vantage Dashboard</span>
              <span style={{ background: "rgba(37,99,235,0.08)", color: "var(--accent)", fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 100 }}>System Live</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444" }} />
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#f59e0b" }} />
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} />
            </div>
          </div>

          {/* Grid Layout inside Dashboard */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
            {/* Sales Stats Block */}
            <div style={{ border: "1px solid var(--border-color)", borderRadius: 12, padding: 18, background: "var(--bg-primary)" }}>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 8, fontWeight: 500 }}>Daily Gross Revenue</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>₹84,290.00</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6, fontSize: 11, color: "#10b981", fontWeight: 600 }}>
                <span>↑ 14.8%</span>
                <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>vs yesterday</span>
              </div>
            </div>

            {/* Total Orders */}
            <div style={{ border: "1px solid var(--border-color)", borderRadius: 12, padding: 18, background: "var(--bg-primary)" }}>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 8, fontWeight: 500 }}>Active Transactions</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>1,402</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6, fontSize: 11, color: "var(--accent)", fontWeight: 600 }}>
                <span>99.9% Uptime</span>
                <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>real-time sync</span>
              </div>
            </div>

            {/* Inventory Indicator */}
            <div style={{ border: "1px solid var(--border-color)", borderRadius: 12, padding: 18, background: "var(--bg-primary)" }}>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 8, fontWeight: 500 }}>Stock Alerts</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 2 }}>
                    <span style={{ fontWeight: 500 }}>Coffee Beans</span>
                    <span style={{ color: "#ef4444", fontWeight: 600 }}>2kg left</span>
                  </div>
                  <div style={{ height: 4, width: "100%", background: "var(--border-color)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: "12%", height: "100%", background: "#ef4444" }} />
                  </div>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 2 }}>
                    <span style={{ fontWeight: 500 }}>Takeaway Boxes</span>
                    <span style={{ color: "#f59e0b", fontWeight: 600 }}>Low (15%)</span>
                  </div>
                  <div style={{ height: 4, width: "100%", background: "var(--border-color)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: "15%", height: "100%", background: "#f59e0b" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Layered Card 2: POS Billing Screen (Desktop Overlay Left) */}
        <div className="hidden lg:block" style={{
          width: 320, background: "var(--bg-secondary)", border: "1px solid var(--border-color)",
          borderRadius: 12, padding: 20, boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
          position: "absolute", bottom: -20, left: -20, zIndex: 3
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12, borderBottom: "1px solid var(--border-color)", paddingBottom: 8, display: "flex", justifyContent: "space-between" }}>
            <span>Checkout Terminal</span>
            <span style={{ color: "var(--accent)" }}>Table #04</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span>Double Cheese Burger × 1</span>
              <span style={{ fontWeight: 500 }}>₹180</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span>Peri Peri Fries × 2</span>
              <span style={{ fontWeight: 500 }}>₹160</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span>Cold Drink × 2</span>
              <span style={{ fontWeight: 500 }}>₹80</span>
            </div>
          </div>
          <div style={{ borderTop: "1px dashed var(--border-color)", paddingTop: 10, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
              <span>Total Amount</span>
              <span style={{ color: "var(--accent)" }}>₹420.00</span>
            </div>
          </div>
          <button style={{ width: "100%", background: "var(--accent)", color: "#fff", border: "none", borderRadius: 6, padding: "10px", fontSize: 13, fontWeight: 600 }}>
            Charge Order
          </button>
        </div>

        {/* Layered Card 3: Website Preview Card (Desktop Overlay Right) */}
        <div className="hidden lg:block" style={{
          width: 300, background: "var(--bg-secondary)", border: "1px solid var(--border-color)",
          borderRadius: 12, overflow: "hidden", boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
          position: "absolute", top: -30, right: -10, zIndex: 3
        }}>
          {/* Mock Browser Top bar */}
          <div style={{ background: "var(--border-color)", height: 28, display: "flex", alignItems: "center", padding: "0 12px", gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#94a3b8" }} />
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#94a3b8" }} />
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#94a3b8" }} />
            <div style={{ background: "var(--bg-secondary)", fontSize: 9, color: "var(--text-secondary)", padding: "2px 16px", borderRadius: 4, marginLeft: 8, flexGrow: 1, textAlign: "center", maxHeight: 16 }}>
              my-cafe.com
            </div>
          </div>
          {/* Mock Web content */}
          <div style={{ padding: 18, background: "var(--bg-primary)", textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 6 }}>Fresh Coffee Daily</div>
            <div style={{ fontSize: 9, color: "var(--text-secondary)", marginBottom: 12 }}>Organic beans roasted to perfection, shipped straight to Chennai.</div>
            <div style={{ display: "inline-block", background: "var(--accent)", color: "#fff", fontSize: 9, fontWeight: 600, padding: "5px 12px", borderRadius: 4 }}>
              Order Now
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
