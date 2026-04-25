"use client";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const facts = [
  { label: "Location", value: "Bengaluru, India", icon: "📍", accent: "#f87171" },
  { label: "Education", value: "B.Tech CSE — IIIT Jabalpur", icon: "🎓", accent: "#c8a96e" },
  { label: "Current Role", value: "Software Engineer @ Yulu", icon: "💼", accent: "#4ade80" },
  { label: "Competitive", value: "Global Rank #1 — CodeChef", icon: "🏆", accent: "#fbbf24" },
  { label: "Experience", value: "2+ Years Professional", icon: "⚡", accent: "#38bdf8" },
  { label: "Focus", value: "Microservices & Full Stack", icon: "🎯", accent: "#818cf8" },
];

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-ramgoliyan-57712a230/", accent: "#38bdf8" },
  { label: "LeetCode", href: "https://leetcode.com/u/abhishekram7/", accent: "#f87171" },
];

export default function About() {
  const { ref: leftRef, inView: leftIn } = useInView(0.2);
  const { ref: rightRef, inView: rightIn } = useInView(0.15);

  return (
    <section id="about" style={{
      background: "linear-gradient(180deg, #060e1a 0%, #0a1628 50%, #060e1a 100%)",
      padding: "4.5rem 2rem", position: "relative", overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.022,
        backgroundImage: "linear-gradient(rgba(200,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none",
      }} />

      {/* Orbs */}
      <div style={{ position: "absolute", top: "10%", left: "-10%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(200,169,110,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "-8%", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle, rgba(56,189,248,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{
        maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1,
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center",
      }}>

        {/* Left — text */}
        <div ref={leftRef} style={{
          opacity: leftIn ? 1 : 0,
          transform: leftIn ? "translateX(0)" : "translateX(-40px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
            <span style={{ width: "28px", height: "1px", background: "#c8a96e", display: "block" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 500 }}>About Me</span>
          </div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700,
            color: "#f8f4ee", lineHeight: 1.2, marginBottom: "1.6rem",
          }}>
            Engineering solutions<br />
            <span style={{
              backgroundImage: "linear-gradient(90deg, #c8a96e 0%, #e2c98a 50%, #c8a96e 100%)",
              backgroundSize: "400px 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 4s linear infinite",
            }}>that scale.</span>
          </h2>

          <p style={{
            fontSize: "0.975rem", color: "rgba(248,244,238,0.55)",
            lineHeight: 1.9, marginBottom: "1.2rem", fontWeight: 300,
          }}>
            I&apos;m a full-stack software engineer from{" "}
            <strong style={{ fontWeight: 600, color: "#c8a96e" }}>IIIT Jabalpur</strong>{" "}
            with a passion for building systems that are not only functional but elegant. I thrive at the intersection of backend robustness and seamless frontend experiences.
          </p>
          <p style={{
            fontSize: "0.975rem", color: "rgba(248,244,238,0.55)",
            lineHeight: 1.9, marginBottom: "2.5rem", fontWeight: 300,
          }}>
            Currently at{" "}
            <strong style={{ fontWeight: 600, color: "#4ade80" }}>Yulu</strong>{" "}
            in Bengaluru, I design scalable microservices handling high-frequency operational data. My toolkit spans Java Spring Boot, React, Angular, Docker, Redis, and AWS.
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {links.map(b => (
              <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer" style={{
                padding: "0.75rem 1.8rem", textDecoration: "none",
                fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.06em",
                borderRadius: "8px", transition: "all 0.25s",
                background: `${b.accent}18`,
                color: b.accent,
                border: `1px solid ${b.accent}44`,
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = `${b.accent}33`;
                  el.style.borderColor = b.accent;
                  el.style.transform = "translateY(-3px)";
                  el.style.boxShadow = `0 8px 24px ${b.accent}33`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = `${b.accent}18`;
                  el.style.borderColor = `${b.accent}44`;
                  el.style.transform = "";
                  el.style.boxShadow = "";
                }}
              >↗ {b.label}</a>
            ))}
          </div>
        </div>

        {/* Right — Quick Facts card */}
        <div ref={rightRef} style={{
          opacity: rightIn ? 1 : 0,
          transform: rightIn ? "translateX(0)" : "translateX(40px)",
          transition: "opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s",
        }}>
          <div style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 100%)",
            border: "1px solid rgba(200,169,110,0.22)",
            borderRadius: "16px", padding: "2.5rem",
            position: "relative", overflow: "hidden",
            boxShadow: "0 8px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}>
            {/* Top accent line */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, #c8a96e, transparent)" }} />

            {/* Corner glow */}
            <div style={{ position: "absolute", top: "-40px", right: "-40px", width: "180px", height: "180px", borderRadius: "50%", background: "radial-gradient(circle, rgba(200,169,110,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

            {/* Title */}
            <div style={{
              display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "2rem",
            }}>
              <span style={{ fontSize: "0.7rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 600 }}>Quick Facts</span>
            </div>

            {/* Facts list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {facts.map((item, i) => (
                <div key={item.label} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "0.9rem 0",
                  borderBottom: i < facts.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                  gap: "1rem",
                  opacity: rightIn ? 1 : 0,
                  transform: rightIn ? "translateX(0)" : "translateX(16px)",
                  transition: `opacity 0.5s ease ${0.2 + i * 0.07}s, transform 0.5s ease ${0.2 + i * 0.07}s`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexShrink: 0 }}>
                    <span style={{ fontSize: "0.85rem" }}>{item.icon}</span>
                    <span style={{ fontSize: "0.7rem", color: "rgba(248,244,238,0.32)", textTransform: "uppercase", letterSpacing: "0.09em" }}>{item.label}</span>
                  </div>
                  <span style={{
                    fontSize: "0.84rem", color: item.accent,
                    textAlign: "right", fontWeight: 500,
                  }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
        @media(max-width:768px){
          #about > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
