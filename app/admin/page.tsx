"use client";
import { useState, useEffect, useCallback } from "react";
import Logo from "../components/Logo";


type Enquiry = {
  id: string; name: string; email: string; phone: string;
  company: string; service: string; budget: string; message: string;
  status: "new" | "contacted" | "in-progress" | "won" | "lost";
  createdAt: string;
};

const STATUS_COLORS: Record<string, string> = {
  new: "#2D6EFF", contacted: "#FEBC2E", "in-progress": "#C084FC", won: "#52D48A", lost: "#8892A4"
};
const STATUS_BG: Record<string, string> = {
  new: "rgba(45,110,255,0.15)", contacted: "rgba(254,188,46,0.15)", "in-progress": "rgba(192,132,252,0.15)", won: "rgba(82,212,138,0.15)", lost: "rgba(136,146,164,0.1)"
};

export default function AdminPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authErr, setAuthErr] = useState("");

  const load = useCallback(async () => {
    const r = await fetch("/api/contact");
    const d = await r.json();
    setEnquiries(d);
    setLoading(false);
  }, []);

  useEffect(() => { if (authed) load(); }, [authed, load]);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/enquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    setEnquiries(e => e.map(x => x.id === id ? { ...x, status: status as Enquiry["status"] } : x));
    if (selected?.id === id) setSelected(s => s ? { ...s, status: status as Enquiry["status"] } : null);
  }

  async function deleteEnquiry(id: string) {
    if (!confirm("Delete this enquiry?")) return;
    await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    setEnquiries(e => e.filter(x => x.id !== id));
    if (selected?.id === id) setSelected(null);
  }

  if (!authed) {
    return (
      <div style={{ minHeight: "100vh", background: "#0A0F1E", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 40, width: 360, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <Logo showText={false} size={44} />
          </div>
          <h1 style={{ fontFamily: "system-ui", fontSize: 22, fontWeight: 700, color: "#F8F9FF", marginBottom: 8 }}>Admin Login</h1>
          <p style={{ fontSize: 14, color: "#8892A4", marginBottom: 28 }}>Vantage Digital Dashboard</p>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password"
            onKeyDown={e => e.key === "Enter" && (password === "admin" ? setAuthed(true) : setAuthErr("Wrong password"))}
            style={{ width: "100%", background: "#141D35", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "12px 16px", fontSize: 14, color: "#F8F9FF", outline: "none", marginBottom: 12, fontFamily: "inherit" }}
          />
          {authErr && <div style={{ color: "#FF6464", fontSize: 13, marginBottom: 12 }}>{authErr}</div>}
          <button onClick={() => password === "admin" ? setAuthed(true) : setAuthErr("Wrong password")}
            style={{ width: "100%", background: "#2D6EFF", color: "#fff", border: "none", padding: "12px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            Login →
          </button>
        </div>
      </div>
    );
  }

  const filtered = enquiries.filter(e => {
    const matchFilter = filter === "all" || e.status === filter;
    const matchSearch = !search || [e.name, e.email, e.company, e.service].some(v => v.toLowerCase().includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  const counts = { all: enquiries.length, new: 0, contacted: 0, "in-progress": 0, won: 0, lost: 0 };
  enquiries.forEach(e => { if (counts[e.status as keyof typeof counts] !== undefined) counts[e.status as keyof typeof counts]++; });

  return (
    <div style={{ minHeight: "100vh", background: "#0A0F1E", color: "#F8F9FF", fontFamily: "system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#0F1628", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, background: "#2D6EFF", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: "#fff" }}>VD</div>
          <span style={{ fontWeight: 600, fontSize: 15 }}>Vantage Digital</span>
          <span style={{ fontSize: 13, color: "#4A5568", paddingLeft: 8, borderLeft: "1px solid rgba(255,255,255,0.1)", marginLeft: 8 }}>Admin Dashboard</span>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a href="/" style={{ fontSize: 13, color: "#8892A4", textDecoration: "none" }}>← View Site</a>
          <button onClick={() => setAuthed(false)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "6px 14px", color: "#8892A4", cursor: "pointer", fontSize: 13 }}>Logout</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ padding: "24px 24px 0", display: "flex", gap: 14, flexWrap: "wrap" }}>
        {Object.entries(counts).map(([k, v]) => (
          <div key={k} onClick={() => setFilter(k)} style={{
            background: filter === k ? "#141D35" : "#0F1628", border: `1px solid ${filter === k ? (k === "all" ? "#2D6EFF" : STATUS_COLORS[k] || "#2D6EFF") : "rgba(255,255,255,0.07)"}`,
            borderRadius: 10, padding: "14px 20px", cursor: "pointer", transition: "all 0.15s", minWidth: 100
          }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: k === "all" ? "#F8F9FF" : STATUS_COLORS[k] || "#F8F9FF" }}>{v}</div>
            <div style={{ fontSize: 12, color: "#8892A4", textTransform: "capitalize", marginTop: 2 }}>{k}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 380px" : "1fr", padding: 24, gap: 20 }}>
        {/* List */}
        <div>
          <div style={{ marginBottom: 16 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, company, service..."
              style={{ width: "100%", background: "#0F1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "10px 16px", fontSize: 14, color: "#F8F9FF", outline: "none", fontFamily: "inherit" }}
            />
          </div>

          {loading ? <div style={{ color: "#8892A4", textAlign: "center", padding: 60 }}>Loading enquiries...</div> :
            filtered.length === 0 ? <div style={{ color: "#8892A4", textAlign: "center", padding: 60 }}>No enquiries found.</div> :
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map(e => (
                <div key={e.id} onClick={() => setSelected(e)} style={{
                  background: selected?.id === e.id ? "#141D35" : "#0F1628",
                  border: `1px solid ${selected?.id === e.id ? "rgba(45,110,255,0.4)" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: 12, padding: "16px 20px", cursor: "pointer", transition: "all 0.15s",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: 15 }}>{e.name}</span>
                      {e.company && <span style={{ color: "#8892A4", fontSize: 13, marginLeft: 8 }}>· {e.company}</span>}
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ background: STATUS_BG[e.status], color: STATUS_COLORS[e.status], fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 100, textTransform: "capitalize" }}>{e.status}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 16, fontSize: 13, color: "#8892A4", flexWrap: "wrap" }}>
                    <span>📧 {e.email}</span>
                    <span>🔧 {e.service}</span>
                    {e.budget && <span>💰 {e.budget}</span>}
                    <span style={{ marginLeft: "auto" }}>{new Date(e.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                </div>
              ))}
            </div>
          }
        </div>

        {/* Detail panel */}
        {selected && (
          <div style={{ background: "#0F1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24, height: "fit-content", position: "sticky", top: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 17 }}>{selected.name}</h3>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#8892A4", cursor: "pointer", fontSize: 18 }}>✕</button>
            </div>

            {[
              ["Email", selected.email, `mailto:${selected.email}`],
              ["Phone", selected.phone || "—", selected.phone ? `tel:${selected.phone}` : null],
              ["Company", selected.company || "—", null],
              ["Service", selected.service, null],
              ["Budget", selected.budget || "—", null],
              ["Received", new Date(selected.createdAt).toLocaleString("en-IN"), null],
            ].map(([k, v, href]) => (
              <div key={k as string} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ fontSize: 11, color: "#4A5568", fontWeight: 500, marginBottom: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>{k}</div>
                {href ? <a href={href as string} style={{ fontSize: 14, color: "#6B9FFF", textDecoration: "none" }}>{v}</a> : <div style={{ fontSize: 14, color: "#F8F9FF" }}>{v}</div>}
              </div>
            ))}

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#4A5568", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Message</div>
              <div style={{ fontSize: 14, color: "#8892A4", lineHeight: 1.7, background: "#141D35", padding: 14, borderRadius: 8 }}>{selected.message}</div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: "#4A5568", fontWeight: 500, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Update Status</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["new", "contacted", "in-progress", "won", "lost"].map(s => (
                  <button key={s} onClick={() => updateStatus(selected.id, s)} style={{
                    background: selected.status === s ? STATUS_BG[s] : "transparent",
                    border: `1px solid ${selected.status === s ? STATUS_COLORS[s] : "rgba(255,255,255,0.1)"}`,
                    color: selected.status === s ? STATUS_COLORS[s] : "#8892A4",
                    borderRadius: 100, padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize", transition: "all 0.15s"
                  }}>{s}</button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <a href={`mailto:${selected.email}?subject=Re: Your Enquiry at Vantage Digital`} style={{ flex: 1, background: "#2D6EFF", color: "#fff", padding: "10px", borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none", textAlign: "center" }}>Reply via Email</a>
              <button onClick={() => deleteEnquiry(selected.id)} style={{ background: "rgba(255,100,100,0.1)", border: "1px solid rgba(255,100,100,0.3)", color: "#FF6464", borderRadius: 8, padding: "10px 14px", fontSize: 13, cursor: "pointer" }}>Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
