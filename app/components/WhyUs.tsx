"use client";
import { CheckCircle2 } from "lucide-react";

const points = [
  { 
    title: "Direct developer communication", 
    desc: "Every line of code is written by our core team. You collaborate directly with the engineers building your systems — no outsourcing, no sales middlemen." 
  },
  { 
    title: "Fixed budgets, clear scopes", 
    desc: "We define project deliverables before signing. You pay a set price for a set list of features. No variable hourly bills or surprise invoices." 
  },
  { 
    title: "Engineered for local systems", 
    desc: "All builds support local Indian integrations including Razorpay portals, GST invoice generation, offline sync capabilities, and local host nodes." 
  },
  { 
    title: "Officially registered vendor", 
    desc: "Vantage Digital (under ComputerBaazi) is an MSME registered business. We provide standard legal SLA contracts and valid tax invoices." 
  }
];

export default function WhyUs() {
  return (
    <section id="why" style={{ padding: "100px 5%", background: "var(--bg-primary)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 60, alignItems: "center" }}>
        <div>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)" }}>Why Choose Us</span>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 10, marginBottom: 40 }}>
            Reliable engineering, not agency templates
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {points.map(p => (
              <div key={p.title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <CheckCircle2 size={20} style={{ color: "var(--accent)", flexShrink: 0, marginTop: 3 }} />
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, color: "var(--text-primary)" }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Flat code display */}
        <div 
          style={{ 
            background: "var(--bg-secondary)", 
            border: "1px solid var(--border-color)", 
            borderRadius: 16, 
            padding: "36px", 
            fontFamily: "monospace", 
            boxShadow: "0 10px 30px rgba(0,0,0,0.01)" 
          }}
        >
          <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
            {["#FF5F57","#FEBC2E","#28C840"].map(c => <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />)}
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.8, color: "var(--text-secondary)" }}>// project-scope.config.js</div>
          <div style={{ height: "0.5em" }} />
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <span style={{ color: "var(--accent)" }}>const </span>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>vantageProject</span>
            <span style={{ color: "var(--text-secondary)" }}> = {"{"}</span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <span style={{ color: "var(--text-secondary)" }}>  scopeLocked: </span>
            <span style={{ color: "var(--accent)", fontWeight: 600 }}>true</span>
            <span style={{ color: "var(--text-secondary)" }}>,</span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <span style={{ color: "var(--text-secondary)" }}>  billingModel: </span>
            <span style={{ color: "var(--text-primary)" }}>&quot;Fixed Quote&quot;</span>
            <span style={{ color: "var(--text-secondary)" }}>,</span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <span style={{ color: "var(--text-secondary)" }}>  integrations: </span>
            <span style={{ color: "var(--text-secondary)" }}>[</span>
            <span style={{ color: "var(--text-primary)" }}>&quot;GST Invoice&quot;</span>
            <span style={{ color: "var(--text-secondary)" }}>, </span>
            <span style={{ color: "var(--text-primary)" }}>&quot;Razorpay&quot;</span>
            <span style={{ color: "var(--text-secondary)" }}>]</span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <span style={{ color: "var(--text-secondary)" }}>  handover: </span>
            <span style={{ color: "var(--text-primary)" }}>&quot;Source Code & DB Keys&quot;</span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8, color: "var(--text-secondary)" }}>{"};"}</div>
          <div style={{ height: "1em" }} />
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>vantage</span>
            <span style={{ color: "var(--text-secondary)" }}>.</span>
            <span style={{ color: "var(--accent)" }}>deploy</span>
            <span style={{ color: "var(--text-secondary)" }}>(vantageProject); </span>
            <span style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>// ✓ complete handover</span>
          </div>
        </div>
      </div>
    </section>
  );
}
