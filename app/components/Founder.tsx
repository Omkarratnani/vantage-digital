"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Founder() {
  return (
    <section id="founder" style={{ padding: "100px 5%", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2.5, textTransform: "uppercase", color: "var(--accent)", marginBottom: 14 }}>Meet the Founder</div>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, letterSpacing: -1, lineHeight: 1.15, marginBottom: 24, color: "var(--text-primary)" }}>
            Omkar Ratnani
          </h2>
          <p style={{ fontSize: "clamp(15px,1.8vw,17px)", color: "var(--text-secondary)", marginBottom: 24, lineHeight: 1.7 }}>
            With a background in software engineering, Omkar founded Vantage Digital (under ComputerBaazi) to help businesses bridge the gap between complex custom software and practical, day-to-day operations.
          </p>
          <p style={{ fontSize: "clamp(15px,1.8vw,17px)", color: "var(--text-secondary)", marginBottom: 32, lineHeight: 1.7 }}>
            &quot;I believe that custom billing software, fast client portals, and responsive websites shouldn&apos;t be exclusive to enterprise budgets. Vantage Digital was started to build solid, reliable systems that simplify your workload.&quot;
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
            <a href="https://wa.me/918839445039" target="_blank" rel="noreferrer" style={{ background: "var(--accent)", color: "#fff", padding: "14px 28px", borderRadius: 8, fontSize: 15, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent)"; }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
