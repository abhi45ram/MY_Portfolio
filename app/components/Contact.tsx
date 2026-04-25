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

const socials = [
  { icon: "✉", label: "Email", value: "ramgoliyanabhishek@gmail.com", accent: "#c8a96e", href: "mailto:ramgoliyanabhishek@gmail.com" },
  { icon: "in", label: "LinkedIn", value: "abhishek-ramgoliyan", accent: "#38bdf8", href: "https://www.linkedin.com/in/abhishek-ramgoliyan-57712a230/" },
  { icon: "{ }", label: "GitHub", value: "abhi45ram", accent: "#a78bfa", href: "https://github.com/abhi45ram" },
  { icon: "⚡", label: "LeetCode", value: "abhishekram7", accent: "#fb923c", href: "https://leetcode.com/u/abhishekram7/" },
];

export default function Contact() {
  const { ref: headerRef, inView: headerIn } = useInView(0.3);
  const { ref: cardsRef, inView: cardsIn } = useInView(0.1);
  const { ref: ctaRef, inView: ctaIn } = useInView(0.3);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("ramgoliyanabhishek@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" style={{
      background: "linear-gradient(180deg, #060e1a 0%, #0a1628 60%, #060e1a 100%)",
      padding: "4.5rem 2rem", position: "relative", overflow: "hidden",
    }}>
      {/* Grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.022,
        backgroundImage: "linear-gradient(rgba(200,169,110,1) 1px,transparent 1px),linear-gradient(90deg,rgba(200,169,110,1) 1px,transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none",
      }} />

      {/* Orbs */}
      <div style={{ position:"absolute",top:"10%",left:"50%",transform:"translateX(-50%)",width:"600px",height:"300px",borderRadius:"50%",background:"radial-gradient(ellipse,rgba(200,169,110,0.07) 0%,transparent 70%)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"-5%",left:"10%",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(circle,rgba(56,189,248,0.05) 0%,transparent 70%)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"-5%",right:"10%",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(circle,rgba(167,139,250,0.05) 0%,transparent 70%)",pointerEvents:"none" }} />

      <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div ref={headerRef} style={{
          textAlign: "center", marginBottom: "3.5rem",
          opacity: headerIn ? 1 : 0,
          transform: headerIn ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.2rem" }}>
            <span style={{ width: "32px", height: "1px", background: "#c8a96e" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 500 }}>Contact</span>
            <span style={{ width: "32px", height: "1px", background: "#c8a96e" }} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 700,
            color: "#f8f4ee", margin: "0 0 1.2rem",
            lineHeight: 1.1,
          }}>
            Let&apos;s Build Something<br />
            <span style={{
              backgroundImage: "linear-gradient(90deg, #c8a96e 0%, #e2c98a 50%, #c8a96e 100%)",
              backgroundSize: "400px 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 4s linear infinite",
            }}>Together.</span>
          </h2>
          <p style={{
            fontSize: "1rem", color: "rgba(248,244,238,0.45)",
            lineHeight: 1.8, fontWeight: 300,
            maxWidth: "460px", margin: "0 auto",
          }}>
            Open to full-time roles, freelance projects, and interesting collaborations. My inbox is always open.
          </p>
        </div>

        {/* Social / contact cards */}
        <div ref={cardsRef} style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "1rem", marginBottom: "3rem",
        }}>
          {socials.map((s, i) => (
            <SocialCard
              key={s.label} s={s} index={i} inView={cardsIn}
              onEmail={s.label === "Email" ? copyEmail : undefined}
              copied={copied}
            />
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} style={{
          textAlign: "center",
          opacity: ctaIn ? 1 : 0,
          transform: ctaIn ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
        }}>
          {/* Big CTA card */}
          <div style={{
            background: "linear-gradient(135deg, rgba(200,169,110,0.1) 0%, rgba(200,169,110,0.03) 100%)",
            border: "1px solid rgba(200,169,110,0.25)",
            borderRadius: "16px", padding: "2.5rem",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,rgba(200,169,110,0.08) 0%,transparent 60%)",pointerEvents:"none" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.8rem" }}>👋</div>
              <p style={{ color: "rgba(248,244,238,0.6)", fontSize: "0.95rem", marginBottom: "1.8rem", fontWeight: 300 }}>
                Prefer email? Drop me a line directly.
              </p>
              <a href="mailto:ramgoliyanabhishek@gmail.com" style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "0.9rem 2.5rem",
                background: "linear-gradient(135deg, #c8a96e, #e2c98a)",
                color: "#0a1628", textDecoration: "none",
                fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.05em",
                borderRadius: "8px", transition: "all 0.25s",
                boxShadow: "0 4px 20px rgba(200,169,110,0.3)",
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = "translateY(-3px)"; el.style.boxShadow = "0 12px 36px rgba(200,169,110,0.45)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = ""; el.style.boxShadow = "0 4px 20px rgba(200,169,110,0.3)"; }}
              >✉ Send a Message</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
        @media(max-width:640px){ section#contact { padding: 4rem 1.2rem !important; } }
      `}</style>
    </section>
  );
}

function SocialCard({ s, index, inView, onEmail, copied }: {
  s: typeof socials[0]; index: number; inView: boolean;
  onEmail?: () => void; copied?: boolean;
}) {
  const [hov, setHov] = useState(false);

  const handleClick = () => {
    if (onEmail) { onEmail(); return; }
    window.open(s.href, "_blank");
  };

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={handleClick}
      style={{
        background: hov
          ? `linear-gradient(135deg, ${s.accent}14 0%, rgba(255,255,255,0.02) 100%)`
          : "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
        borderTop: `1px solid ${hov ? s.accent + "77" : s.accent + "28"}`,
        borderRight: `1px solid ${hov ? s.accent + "77" : s.accent + "28"}`,
        borderBottom: `1px solid ${hov ? s.accent + "77" : s.accent + "28"}`,
        borderLeft: `1px solid ${hov ? s.accent + "77" : s.accent + "28"}`,
        borderRadius: "14px", padding: "1.6rem",
        cursor: "pointer", position: "relative", overflow: "hidden",
        opacity: inView ? 1 : 0,
        transform: inView
          ? hov ? "translateY(-6px)" : "translateY(0)"
          : "translateY(30px)",
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.35s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s, background 0.3s, box-shadow 0.3s`,
        boxShadow: hov ? `0 12px 40px rgba(0,0,0,0.4), 0 0 30px ${s.accent}18` : "0 2px 16px rgba(0,0,0,0.2)",
      }}
    >
      {/* Glow */}
      <div style={{
        position:"absolute",top:"-20px",right:"-20px",width:"100px",height:"100px",borderRadius:"50%",
        background:`radial-gradient(circle,${s.accent}22 0%,transparent 70%)`,
        opacity: hov ? 1 : 0, transition:"opacity 0.3s", pointerEvents:"none",
      }} />

      {/* Icon */}
      <div style={{
        width: "42px", height: "42px", borderRadius: "10px",
        background: `${s.accent}18`,
        borderTop: `1px solid ${s.accent}44`,
        borderRight: `1px solid ${s.accent}44`,
        borderBottom: `1px solid ${s.accent}44`,
        borderLeft: `1px solid ${s.accent}44`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "0.95rem", color: s.accent, fontFamily: "monospace",
        fontWeight: 700, marginBottom: "1rem",
        boxShadow: hov ? `0 0 16px ${s.accent}44` : "none",
        transition: "box-shadow 0.3s",
      }}>{s.icon}</div>

      <div style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: s.accent, fontWeight: 600, marginBottom: "0.4rem" }}>{s.label}</div>
      <div style={{ fontSize: "0.78rem", color: "rgba(248,244,238,0.5)", fontWeight: 300, wordBreak: "break-all", marginBottom: "1.2rem" }}>{s.value}</div>

      <div style={{
        display: "inline-flex", alignItems: "center", gap: "0.3rem",
        fontSize: "0.72rem", color: s.accent, fontWeight: 600, letterSpacing: "0.04em",
      }}>
        {onEmail
          ? (copied ? "✓ Copied!" : "Copy Email")
          : "↗ Open"}
      </div>
    </div>
  );
}
