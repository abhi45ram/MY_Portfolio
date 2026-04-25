"use client";
import { useEffect, useState } from "react";

const titles = ["Software Engineer", "Full-Stack Developer", "Java Specialist", "React Developer"];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const current = titles[titleIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => { setDisplayed(current.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }, 60);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => { setDisplayed(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }, 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTitleIdx(i => (i + 1) % titles.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, titleIdx]);

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      background: "linear-gradient(150deg, #060e1a 0%, #0a1628 50%, #0f2044 100%)",
      display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden", paddingTop: "68px",
    }}>
      {/* Animated grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.035,
        backgroundImage: "linear-gradient(rgba(200,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        animation: "gridPan 8s linear infinite",
      }} />

      {/* Floating orbs */}
      {[
        { size: 420, top: "8%", right: "-8%", delay: "0s" },
        { size: 260, top: "55%", right: "12%", delay: "2s" },
        { size: 180, top: "30%", left: "5%", delay: "4s" },
      ].map((o, i) => (
        <div key={i} style={{
          position: "absolute", width: o.size, height: o.size, borderRadius: "50%",
          border: "1px solid rgba(200,169,110,0.08)",
          top: o.top, right: (o as any).right, left: (o as any).left,
          animation: `float ${6 + i * 2}s ease-in-out infinite`,
          animationDelay: o.delay,
          pointerEvents: "none",
        }} />
      ))}

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "4rem 2rem", width: "100%", position: "relative", zIndex: 1, display: "flex", alignItems: "flex-start", gap: "4rem" }}>

        {/* Left: text content */}
        <div style={{ flex: 1, minWidth: 0 }}>

        <div style={{ animation: "heroFadeUp 0.7s 0.1s ease both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.5rem" }}>
            <span style={{ width: "32px", height: "1px", background: "#c8a96e", display: "block" }} />
            <span style={{ fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 500 }}>
              {displayed}<span className="cursor" style={{ color: "#c8a96e" }}>|</span>
            </span>
          </div>
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(3rem, 8vw, 5.8rem)",
          fontWeight: 700, color: "#f8f4ee",
          lineHeight: 1.05, marginBottom: "1.5rem",
          animation: "heroFadeUp 0.7s 0.2s ease both",
        }}>
          Abhishek<br />
          <span style={{
            color: "#c8a96e",
            backgroundImage: "linear-gradient(90deg, #c8a96e 0%, #e2c98a 50%, #c8a96e 100%)",
            backgroundSize: "400px 100%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite",
          }}>Ramgoliyan</span>
        </h1>

        <p style={{
          fontSize: "1.1rem", color: "rgba(248,244,238,0.6)",
          maxWidth: "520px", lineHeight: 1.8, marginBottom: "1.2rem",
          fontWeight: 300, animation: "heroFadeUp 0.7s 0.3s ease both",
        }}>
          Building scalable, production-grade systems with Java Spring Boot, RESTful APIs, React & Angular — now exploring the <strong style={{ color: "#c8a96e", fontWeight: 500 }}>AI & LLM</strong> space.
          Currently at <strong style={{ color: "rgba(248,244,238,0.9)", fontWeight: 500 }}>Yulu</strong>, Bengaluru.
        </p>

        {/* Info badges */}
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginBottom: "2rem", animation: "heroFadeUp 0.7s 0.38s ease both" }}>
          {[
            { icon: "🎓", text: "IIIT Jabalpur" },
            { icon: "📍", text: "Bengaluru, India" },
            { icon: "💼", text: "2+ Yrs Experience" },
          ].map(b => (
            <span key={b.text} style={{
              display: "inline-flex", alignItems: "center", gap: "0.35rem",
              padding: "0.35rem 0.85rem",
              background: "rgba(200,169,110,0.08)",
              border: "1px solid rgba(200,169,110,0.25)",
              borderRadius: "20px",
              fontSize: "0.74rem", color: "rgba(248,244,238,0.7)",
              fontWeight: 400, letterSpacing: "0.03em",
            }}>
              <span>{b.icon}</span>{b.text}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "heroFadeUp 0.7s 0.4s ease both" }}>
          <a href="#experience" style={{
            padding: "0.9rem 2.2rem", background: "#c8a96e",
            color: "#0a1628", textDecoration: "none",
            fontWeight: 600, fontSize: "0.875rem", letterSpacing: "0.04em",
            borderRadius: "2px", transition: "all 0.25s",
            display: "inline-block", position: "relative", overflow: "hidden",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 24px rgba(200,169,110,0.35)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = ""; (e.currentTarget as HTMLAnchorElement).style.boxShadow = ""; }}
          >View My Work</a>
          <a href="#contact" style={{
            padding: "0.9rem 2.2rem", border: "1px solid rgba(248,244,238,0.2)",
            color: "rgba(248,244,238,0.8)", textDecoration: "none",
            fontWeight: 400, fontSize: "0.875rem", letterSpacing: "0.04em",
            borderRadius: "2px", transition: "all 0.25s", display: "inline-block",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "#c8a96e"; (e.currentTarget as HTMLAnchorElement).style.color = "#c8a96e"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(248,244,238,0.2)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(248,244,238,0.8)"; }}
          >Get In Touch</a>
        </div>

        </div>{/* end left column */}

        {/* Right: profile photo */}
        <div style={{
          flexShrink: 0, width: "380px",
          animation: "heroFadeUp 0.7s 0.35s ease both",
          display: "flex", justifyContent: "center", alignItems: "center",
          paddingTop: "3.5rem",
        }}>
          <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>

            {/* Ambient glow */}
            <div style={{
              position: "absolute", width: "360px", height: "360px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(200,169,110,0.18) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />

            {/* Spinning dashed ring */}
            <div style={{
              position: "absolute", width: "340px", height: "340px", borderRadius: "50%",
              border: "1.5px dashed rgba(200,169,110,0.3)",
              animation: "spinRing 18s linear infinite",
              pointerEvents: "none",
            }} />

            {/* Solid accent ring */}
            <div style={{
              position: "absolute", width: "310px", height: "310px", borderRadius: "50%",
              border: "1px solid rgba(200,169,110,0.2)",
              pointerEvents: "none",
            }} />

            {/* Photo */}
            <div style={{
              width: "280px", height: "280px", borderRadius: "50%", overflow: "hidden",
              border: "3px solid #c8a96e",
              boxShadow: "0 0 0 6px rgba(200,169,110,0.1), 0 20px 60px rgba(0,0,0,0.5)",
              position: "relative", zIndex: 1,
            }}>
              <img
                src="/profile.jpg"
                alt="Abhishek Ramgoliyan"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", objectPosition: "center top",
                  display: "block",
                }}
              />
            </div>

            {/* Floating badge — available */}
            <div style={{
              position: "absolute", bottom: "18px", right: "-8px",
              background: "linear-gradient(135deg, #0a1628, #0f2044)",
              border: "1px solid rgba(200,169,110,0.4)",
              borderRadius: "30px", padding: "0.45rem 1rem",
              display: "flex", alignItems: "center", gap: "0.45rem",
              zIndex: 2, boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 6px #4ade80", flexShrink: 0, animation: "pulse 2s ease-in-out infinite" }} />
              <span style={{ fontSize: "0.72rem", color: "#f8f4ee", fontWeight: 500, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>Available for work</span>
            </div>

          </div>
        </div>

      </div>


      <style>{`
        @keyframes heroFadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes heroFadeIn { from{opacity:0} to{opacity:1} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes gridPan { 0%{background-position:0 0} 100%{background-position:60px 60px} }
        @keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
        @keyframes scrollBob { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)} }
        @keyframes spinRing { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulse { 0%,100%{box-shadow:0 0 6px #4ade80} 50%{box-shadow:0 0 12px #4ade80} }
        @media (max-width: 768px) {
          #hero > div { flex-direction: column-reverse !important; gap: 2rem !important; }
          #hero > div > div:last-child { width: auto !important; }
        }
      `}</style>
    </section>
  );
}

