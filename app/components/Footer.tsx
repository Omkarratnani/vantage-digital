"use client";
export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border-color)", padding: "36px 5%", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20, position: "relative", zIndex: 1 }}>
      <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
        © 2025 <a href="/admin" style={{ color: "var(--text-secondary)", textDecoration: "none", cursor: "default" }}>Vantage Digital</a> by ComputerBaazi · MSME Registered · Chennai, India
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {["#services","#packages","#portfolio","#contact"].map(h => (
          <a key={h} href={h} style={{ fontSize: 13, color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s", textTransform: "capitalize" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-secondary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}
          >{h.slice(1)}</a>
        ))}
      </div>
    </footer>
  );
}
