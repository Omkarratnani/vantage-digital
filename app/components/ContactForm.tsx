"use client";
import { useState } from "react";
import { Mail, MessageSquare, MapPin, Clock, CheckCircle2 } from "lucide-react";

const services = ["Business Website", "Custom POS System", "SaaS Product", "Web Application", "Domain & Hosting", "AMC / Maintenance", "Other"];
const budgets = ["Under ₹10,000", "₹10,000 – ₹30,000", "₹30,000 – ₹75,000", "₹75,000+", "Let's discuss"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: "", budget: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const d = await r.json();
      if (r.ok) { 
        setStatus("success"); 
        setMsg("Inquiry received. We will get back to you within 24 hours."); 
        setForm({ name: "", email: "", phone: "", company: "", service: "", budget: "", message: "" }); 
      } else { 
        setStatus("error"); 
        setMsg(d.error || "Something went wrong. Please try again."); 
      }
    } catch { 
      setStatus("error"); 
      setMsg("Network error. Please try again."); 
    }
  }

  const inp = (style?: React.CSSProperties): React.CSSProperties => ({
    width: "100%", background: "var(--bg-primary)", border: "1px solid var(--border-color)", borderRadius: 6,
    padding: "12px 16px", fontSize: 14, color: "var(--text-primary)", outline: "none", transition: "border-color 0.2s",
    fontFamily: "inherit", ...style,
  });

  const contacts = [
    { icon: Mail, label: "Email", val: "hello@vantagedigital.in" },
    { icon: MessageSquare, label: "WhatsApp Direct", val: "+91 88394 45039" },
    { icon: MapPin, label: "HQ Location", val: "Chennai, India" },
    { icon: Clock, label: "Response SLA", val: "Within 24 business hours" },
  ];

  return (
    <section id="contact" style={{ padding: "100px 5%", background: "var(--bg-primary)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 60, alignItems: "start" }}>
        
        {/* Left Info Column */}
        <div>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)" }}>Consultation</span>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 10, marginBottom: 16 }}>
            Let&apos;s map your system requirements
          </h2>
          <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 40 }}>
            Book a free consultation. Tell us about your operational bottlenecks and we will provide a concrete feature checklist with a fixed-price proposal.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 40 }}>
            {contacts.map(c => {
              const Icon = c.icon;
              return (
                <div key={c.label} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 6, background: "var(--glow)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={18} style={{ color: "var(--accent)" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text-secondary)", fontWeight: 500 }}>{c.label}</div>
                    <div style={{ fontSize: 14.5, color: "var(--text-primary)", fontWeight: 600 }}>{c.val}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ padding: 24, background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#10b981", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <CheckCircle2 size={16} /> MSME Registered Contractor
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
              We operate with official project SLA agreements, tax-compliant invoicing, and full intellectual property handovers upon delivery.
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <form onSubmit={submit} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 12, padding: 36, boxShadow: "0 10px 30px rgba(0,0,0,0.01)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Your Name *</label>
              <input required type="text" value={form.name} placeholder="e.g. Omkar Ratnani" onChange={e => set("name", e.target.value)} style={inp()} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Email Address *</label>
              <input required type="email" value={form.email} placeholder="e.g. omkar@company.com" onChange={e => set("email", e.target.value)} style={inp()} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Phone / WhatsApp *</label>
              <input required type="text" value={form.phone} placeholder="e.g. +91 88394 45039" onChange={e => set("phone", e.target.value)} style={inp()} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Business Name</label>
              <input type="text" value={form.company} placeholder="e.g. Vantage Cafe" onChange={e => set("company", e.target.value)} style={inp()} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Requested Service *</label>
              <select required value={form.service} onChange={e => set("service", e.target.value)} style={{ ...inp(), cursor: "pointer" }}>
                <option value="">Select service...</option>
                {services.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Estimated Budget</label>
              <select value={form.budget} onChange={e => set("budget", e.target.value)} style={{ ...inp(), cursor: "pointer" }}>
                <option value="">Select budget range...</option>
                {budgets.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Project Scope Details *</label>
            <textarea required rows={4} value={form.message} placeholder="Describe the billing, database, or portal systems you require..." onChange={e => set("message", e.target.value)} style={{ ...inp({ resize: "vertical", minHeight: 100 }) }} />
          </div>

          {status === "success" && <div style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 6, padding: "12px 16px", fontSize: 13.5, color: "#10b981", marginBottom: 16 }}>✓ {msg}</div>}
          {status === "error" && <div style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 6, padding: "12px 16px", fontSize: 13.5, color: "#ef4444", marginBottom: 16 }}>✗ {msg}</div>}

          <button type="submit" disabled={status === "loading"} style={{
            width: "100%", background: "var(--accent)", color: "#fff", padding: "14px", borderRadius: 6,
            fontSize: 14.5, fontWeight: 600, border: "none", cursor: status === "loading" ? "not-allowed" : "pointer",
            opacity: status === "loading" ? 0.7 : 1, transition: "background-color 0.2s", fontFamily: "inherit",
          }}>
            {status === "loading" ? "Submitting Audit..." : "Submit Project Inquiry →"}
          </button>
        </form>
      </div>
    </section>
  );
}
