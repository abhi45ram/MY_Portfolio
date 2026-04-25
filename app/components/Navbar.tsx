"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = links.map(l => l.href.slice(1));
      for (const s of sections.reverse()) {
        const el = document.getElementById(s);
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveSection(s); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.45s cubic-bezier(0.4,0,0.2,1)",
      background: scrolled ? "rgba(6,14,26,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(200,169,110,0.12)" : "none",
      padding: "0 2rem",
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px" }}>
        <a href="#hero" style={{ textDecoration: "none" }}>
          <span style={{
            fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700,
            color: scrolled ? "#c8a96e" : "#f8f4ee",
            transition: "color 0.3s",
            letterSpacing: "-0.01em",
          }}>AR</span>
        </a>

        <div className="desktop-nav" style={{ display: "flex", gap: "2rem" }}>
          {links.map((l) => {
            const isActive = activeSection === l.href.slice(1);
            return (
              <a key={l.href} href={l.href} className="nav-link" style={{
                textDecoration: "none", fontSize: "0.82rem",
                fontWeight: isActive ? 500 : 400,
                letterSpacing: "0.05em", textTransform: "uppercase",
                color: isActive ? "#c8a96e" : scrolled ? "rgba(248,244,238,0.72)" : "rgba(248,244,238,0.85)",
                transition: "color 0.25s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#c8a96e")}
                onMouseLeave={e => (e.currentTarget.style.color = isActive ? "#c8a96e" : scrolled ? "rgba(248,244,238,0.72)" : "rgba(248,244,238,0.85)")}
              >{l.label}</a>
            );
          })}
        </div>

        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={{
          textDecoration: "none", padding: "0.48rem 1.2rem",
          border: "1px solid #c8a96e", borderRadius: "2px",
          fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.07em",
          textTransform: "uppercase", color: "#c8a96e",
          transition: "all 0.22s",
        }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#c8a96e"; (e.currentTarget as HTMLAnchorElement).style.color = "#0a1628"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = "#c8a96e"; (e.currentTarget as HTMLAnchorElement).style.transform = ""; }}
        >Resume</a>
      </div>
    </nav>
  );
}
