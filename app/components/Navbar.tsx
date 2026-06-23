"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#packages", label: "Packages" },
    { href: "#process", label: "Process" },
    { href: "#why", label: "Why Us" },
    { href: "#portfolio", label: "Work" },
  ];

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "var(--bg-primary)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border-color)" : "1px solid transparent",
        transition: "all 0.2s ease-in-out",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 5%", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <Logo showText={true} size={30} />
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 24, alignItems: "center" }} className="hidden md:flex">
          {links.map(l => (
            <a key={l.href} href={l.href} style={{ color: "var(--text-secondary)", fontSize: 14, fontWeight: 500, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}
            >{l.label}</a>
          ))}
          
          <a href="#contact" style={{
            background: "var(--accent)", color: "#fff", padding: "8px 18px",
            borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "background-color 0.2s"
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent)"; }}
          >Book Consultation</a>

          {mounted && (
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 4 }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
        </div>

        {/* Mobile hamburger */}
        <div className="flex md:hidden items-center gap-4">
          {mounted && (
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} style={{ background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", display: "flex", padding: 4 }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", fontSize: 20 }}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", padding: "16px 5%" }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ display: "block", color: "var(--text-secondary)", fontSize: 15, padding: "10px 0", textDecoration: "none", borderBottom: "1px solid var(--border-color)" }}>{l.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} style={{ display: "block", marginTop: 12, background: "var(--accent)", color: "#fff", padding: "12px", borderRadius: 6, textAlign: "center", fontWeight: 600, textDecoration: "none" }}>Book Consultation</a>
        </div>
      )}
    </nav>
  );
}
