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

const projects = [
  {
    title: "Plasma & Blood Donation",
    desc: "Scalable MERN stack platform connecting blood donors and recipients. JWT auth, Redux Toolkit, real-time donation history, and automated reminders.",
    tech: ["Node.js", "Express.js", "React", "MongoDB", "JWT", "Redux Toolkit"],
    github: null,
    live: "https://blood-donation-app-6trt.onrender.com/login",
    highlight: "Donor management platform",
    number: "01",
    accent: "#f87171",
    glow: "rgba(248,113,113,0.12)",
  },
  {
    title: "Child Donation Fund",
    desc: "Led a team of 4 to build a donation platform showcasing child profiles with personal stories. Donors can track real-world impact through interactive dashboards.",
    tech: ["Node.js", "Express.js", "React", "MongoDB", "Material UI"],
    github: "https://github.com/abhi45ram/Child_Fund_Donation",
    live: null,
    highlight: "Team lead — 4 engineers",
    number: "02",
    accent: "#c8a96e",
    glow: "rgba(200,169,110,0.12)",
  },
  {
    title: "OrderNest — Restaurant SaaS",
    desc: "Comprehensive restaurant management platform built from scratch at IBEE Hosting. Includes Menu, Coupons, Loyalty Points, Indents, and Events modules.",
    tech: ["React", "Spring Boot", "Next.js", "SEO", "Microservices"],
    github: null,
    live: null,
    highlight: "Built at IBEE Hosting",
    number: "03",
    accent: "#818cf8",
    glow: "rgba(129,140,248,0.12)",
  },
];

function ProjectCard({ p, index, inView }: { p: typeof projects[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        background: hovered
          ? "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.025) 100%)"
          : "linear-gradient(135deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0.01) 100%)",
        border: `1px solid ${hovered ? p.accent + "66" : p.accent + "28"}`,
        borderRadius: "14px",
        padding: "2.2rem",
        overflow: "hidden",
        cursor: "default",
        opacity: inView ? 1 : 0,
        transform: inView
          ? hovered ? "translateY(-8px)" : "translateY(0)"
          : "translateY(50px)",
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.4s cubic-bezier(0.4,0,0.2,1), border-color 0.3s, background 0.3s, box-shadow 0.3s`,
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.5), 0 0 60px ${p.glow}`
          : "0 4px 30px rgba(0,0,0,0.25)",
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, ${p.accent}, transparent)`,
        opacity: hovered ? 1 : 0.5,
        transition: "opacity 0.3s",
      }} />

      {/* Ghost number */}
      <div style={{
        position: "absolute", top: "0.5rem", right: "1.2rem",
        fontFamily: "'Playfair Display', serif",
        fontSize: "6rem", fontWeight: 700, lineHeight: 1,
        color: p.accent, opacity: hovered ? 0.1 : 0.05,
        transition: "opacity 0.3s", userSelect: "none",
        pointerEvents: "none",
      }}>{p.number}</div>

      {/* Glow blob */}
      <div style={{
        position: "absolute", bottom: "-30px", right: "-30px",
        width: "180px", height: "180px", borderRadius: "50%",
        background: `radial-gradient(circle, ${p.glow} 0%, transparent 70%)`,
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.4s",
        pointerEvents: "none",
      }} />

      {/* Highlight badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: "0.4rem",
        marginBottom: "1rem",
      }}>
        <span style={{
          width: "6px", height: "6px", borderRadius: "50%",
          background: p.accent, flexShrink: 0,
          boxShadow: `0 0 8px ${p.accent}`,
        }} />
        <span style={{
          fontSize: "0.68rem", letterSpacing: "0.1em",
          textTransform: "uppercase", color: p.accent, fontWeight: 600,
        }}>{p.highlight}</span>
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "1.25rem", fontWeight: 700,
        color: "#f8f4ee", marginBottom: "0.9rem", lineHeight: 1.3,
      }}>{p.title}</h3>

      {/* Description */}
      <p style={{
        fontSize: "0.875rem", color: "rgba(248,244,238,0.5)",
        lineHeight: 1.8, fontWeight: 300, marginBottom: "1.6rem",
      }}>{p.desc}</p>

      {/* Tech tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.6rem" }}>
        {p.tech.map(t => (
          <span key={t} style={{
            fontSize: "0.7rem", padding: "0.28rem 0.75rem",
            background: `${p.accent}14`,
            border: `1px solid ${p.accent}40`,
            color: p.accent, borderRadius: "20px", fontWeight: 500,
          }}>{t}</span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: "0.4rem",
            fontSize: "0.78rem", color: "#f8f4ee", fontWeight: 600,
            textDecoration: "none", letterSpacing: "0.04em",
            padding: "0.4rem 1rem",
            background: p.accent,
            borderRadius: "20px",
            transition: "opacity 0.2s, transform 0.2s",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; (e.currentTarget as HTMLAnchorElement).style.transform = ""; }}
          >↗ Live Demo</a>
        )}
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: "0.4rem",
            fontSize: "0.78rem", color: p.accent, fontWeight: 600,
            textDecoration: "none", letterSpacing: "0.04em",
            borderBottom: `1px solid ${p.accent}44`,
            paddingBottom: "1px", transition: "border-color 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.borderColor = p.accent}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.borderColor = `${p.accent}44`}
          >↗ GitHub</a>
        )}
        {!p.live && !p.github && (
          <span style={{ fontSize: "0.72rem", color: "rgba(248,244,238,0.25)", fontStyle: "italic" }}>
            Private — company project
          </span>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref: headerRef, inView: headerInView } = useInView(0.3);
  const { ref: gridRef, inView: gridInView } = useInView(0.08);
  const { ref: footerRef, inView: footerInView } = useInView(0.3);

  return (
    <section id="projects" style={{
      background: "linear-gradient(180deg, #060e1a 0%, #0d1a30 50%, #060e1a 100%)",
      padding: "4.5rem 2rem", position: "relative", overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.022,
        backgroundImage: "linear-gradient(rgba(200,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none",
      }} />

      {/* Orbs */}
      <div style={{ position: "absolute", top: "20%", right: "-8%", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle, rgba(248,113,113,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "15%", left: "-6%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(129,140,248,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div ref={headerRef} style={{
          marginBottom: "2.5rem",
          opacity: headerInView ? 1 : 0,
          transform: headerInView ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
            <span style={{ width: "28px", height: "1px", background: "#c8a96e", display: "block" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 500 }}>Work</span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.2rem, 4vw, 3rem)", fontWeight: 700,
            color: "#f8f4ee", margin: 0,
          }}>Featured Projects</h2>
          <p style={{ marginTop: "0.8rem", color: "rgba(248,244,238,0.4)", fontSize: "0.9rem", fontWeight: 300 }}>
            Things I&apos;ve built that I&apos;m proud of.
          </p>
        </div>

        {/* Cards grid */}
        <div ref={gridRef} style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem", marginBottom: "3rem",
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} inView={gridInView} />
          ))}
        </div>

        {/* Footer banner */}
        <div ref={footerRef} style={{
          background: "linear-gradient(135deg, rgba(200,169,110,0.08) 0%, rgba(200,169,110,0.03) 100%)",
          border: "1px solid rgba(200,169,110,0.2)",
          borderRadius: "12px", padding: "2rem 2.5rem",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: "1.5rem",
          opacity: footerInView ? 1 : 0,
          transform: footerInView ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
        }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "#f8f4ee", marginBottom: "0.3rem" }}>
              1000+ problems solved on competitive platforms
            </div>
            <div style={{ fontSize: "0.82rem", color: "rgba(248,244,238,0.35)", fontWeight: 300 }}>
              LeetCode · GeeksForGeeks · CodeChef · Coding Ninjas
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            {[
              { name: "LeetCode",      href: "https://leetcode.com/u/abhishekram7/" },
              { name: "GeeksForGeeks", href: "https://www.geeksforgeeks.org/profile/20bcs0142?tab=activity" },
              { name: "CodeChef",      href: "https://www.codechef.com/users/abhishekr99" },
            ].map(({ name, href }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" style={{
                padding: "0.4rem 1rem",
                border: "1px solid rgba(200,169,110,0.25)",
                color: "#c8a96e", fontSize: "0.74rem",
                borderRadius: "20px", letterSpacing: "0.04em",
                background: "rgba(200,169,110,0.05)",
                textDecoration: "none", transition: "all 0.2s",
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "rgba(200,169,110,0.15)"; el.style.borderColor = "rgba(200,169,110,0.6)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "rgba(200,169,110,0.05)"; el.style.borderColor = "rgba(200,169,110,0.25)"; }}
              >↗ {name}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
