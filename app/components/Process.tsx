"use client";
import { Search, Map, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "1. Understand",
    desc: "We analyze your business operations, outline features, and map your requirements. We agree on exact goals before writing any code."
  },
  {
    icon: Map,
    title: "2. Plan",
    desc: "You get a fixed-price scope proposal outlining the timeline and database structure. No variable rates, hidden charges, or surprises."
  },
  {
    icon: Code2,
    title: "3. Build",
    desc: "We code in weekly sprints, updating a staging website URL so you can track progress, test forms, and give feedback in real time."
  },
  {
    icon: Rocket,
    title: "4. Launch & Support",
    desc: "We configure hosting, deploy code, train your staff, and hand over the database credentials. Ongoing retainer support is optional."
  }
];

export default function Process() {
  return (
    <section id="process" style={{ padding: "100px 5%", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 60 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)" }}>Our Workflow</span>
          <h2 style={{ fontFamily: "system-ui", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 10, marginBottom: 16 }}>
            A structured plan, zero surprises
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 520, lineHeight: 1.6 }}>
            We work with clear timelines, simple milestones, and open progress links. You always know exactly what we are building.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 36, position: "relative" }}>
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={s.title} style={{ position: "relative" }}>
                <div style={{ width: 44, height: 44, borderRadius: 8, background: "var(--glow)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <Icon size={20} style={{ color: "var(--accent)" }} />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10, color: "var(--text-primary)" }}>{s.title}</h3>
                <p style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>{s.desc}</p>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block" style={{ position: "absolute", top: 22, left: "70%", width: "50%", height: 1, borderTop: "1.5px dashed var(--border-color)", zIndex: 0 }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
