"use client";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.15) {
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

const experiences = [
  {
    company: "Yulu",
    role: "Software Engineer",
    period: "Aug 2025 – Present",
    location: "Bengaluru, India",
    type: "Full-time",
    accent: "#4ade80",
    points: [
      "Designed scalable microservices for inventory and audit report management using Spring Boot, MySQL and Angular, handling high-frequency operational data across 10,000+ daily transactions.",
      "Architected and delivered core modules — Bike Items Management, Audit Reports — reducing manual reconciliation time by 30%. Stock Audit module improved warehouse accuracy from 65% to 95%+.",
      "Built inter- and intra-city Stock Transfer workflows with automated Delivery Challan and E-Way Bill generation, reducing manual documentation time by 70%.",
      "Led API design, state management, and third-party integrations, collaborating with product and QA teams to ensure reliability and maintainability.",
    ],
    tech: ["Java", "Spring Boot", "Angular", "MySQL", "Microservices", "REST APIs"],
  },
  {
    company: "IBEE Hosting",
    role: "Software Engineer",
    period: "Feb 2025 – Aug 2025",
    location: "Hyderabad, India",
    type: "Full-time",
    accent: "#c8a96e",
    points: [
      "Constructed OrderNest, a full-stack restaurant management platform from scratch using Spring Boot backend and ReactJS frontend, with focus on modularity and scalability.",
      "Implemented 5 production modules: Menu Management, Coupon Engine, Loyalty Points, Indents, and Events — supporting end-to-end customer lifecycle management.",
      "Developed 2 responsive landing websites for OrderNest and IBEE Hosting using Next.js and Spring Boot, optimized for SEO and performance.",
    ],
    tech: ["React", "Next.js", "Spring Boot", "SEO", "MySQL"],
  },
  {
    company: "Gothia Digital Solutions AB",
    role: "Software Engineer",
    period: "Jun 2024 – Feb 2025",
    location: "Remote, India",
    type: "Full-time",
    accent: "#818cf8",
    points: [
      "Developed User Management and Customer Management modules from scratch using Node.js and Angular, improving operational efficiency by 60%.",
      "Revamped mailing service by migrating logic to backend using the Mediator Pattern, reducing server load by 40%.",
      "Integrated REST APIs end-to-end with validation and testing, ensuring data integrity and UI responsiveness.",
    ],
    tech: ["Angular", "Node.js", "REST APIs", "Mediator Pattern", "TypeScript"],
  },
];

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const { ref, inView } = useInView();

  return (
    <div ref={ref} style={{
      display: "flex", gap: "0", alignItems: "flex-start",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(48px)",
      transition: `opacity 0.7s ease ${index * 0.18}s, transform 0.7s ease ${index * 0.18}s`,
    }}>
      {/* Timeline column */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "60px", flexShrink: 0 }}>
        {/* Dot */}
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{
            width: "16px", height: "16px", borderRadius: "50%",
            background: exp.accent,
            boxShadow: `0 0 0 4px rgba(${exp.accent === "#4ade80" ? "74,222,128" : exp.accent === "#c8a96e" ? "200,169,110" : "129,140,248"},0.2), 0 0 20px ${exp.accent}66`,
            transition: "box-shadow 0.3s",
            animation: inView ? `dotPulse${index} 2.5s ease-in-out infinite` : "none",
          }} />
        </div>
        {/* Line below dot */}
        {index < experiences.length - 1 && (
          <div style={{
            width: "1px", flexGrow: 1, marginTop: "8px",
            background: `linear-gradient(to bottom, ${exp.accent}66, rgba(200,169,110,0.08))`,
            minHeight: "80px",
          }} />
        )}
      </div>

      {/* Card */}
      <div style={{ flex: 1, marginBottom: index < experiences.length - 1 ? "3rem" : 0, marginLeft: "1.5rem" }}>
        {/* Period badge above card */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          marginBottom: "0.85rem",
        }}>
          <span style={{
            fontSize: "0.72rem", color: exp.accent, fontWeight: 600,
            letterSpacing: "0.1em", textTransform: "uppercase",
          }}>{exp.period}</span>
          <span style={{
            fontSize: "0.65rem", padding: "0.15rem 0.6rem",
            border: `1px solid ${exp.accent}55`,
            color: exp.accent, borderRadius: "20px",
            background: `${exp.accent}11`,
          }}>{exp.type}</span>
        </div>

        {/* Glass card */}
        <div style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)",
          border: `1px solid ${exp.accent}33`,
          borderRadius: "12px",
          padding: "2rem",
          backdropFilter: "blur(10px)",
          boxShadow: `0 4px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)`,
          position: "relative", overflow: "hidden",
          transition: "border-color 0.3s, box-shadow 0.3s",
        }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = `${exp.accent}77`;
            (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 60px rgba(0,0,0,0.4), 0 0 40px ${exp.accent}18, inset 0 1px 0 rgba(255,255,255,0.08)`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = `${exp.accent}33`;
            (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)";
          }}
        >
          {/* Glow blob */}
          <div style={{
            position: "absolute", top: "-40px", right: "-40px",
            width: "160px", height: "160px", borderRadius: "50%",
            background: `radial-gradient(circle, ${exp.accent}18 0%, transparent 70%)`,
            pointerEvents: "none",
          }} />

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.3rem", flexWrap: "wrap", gap: "0.5rem" }}>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.35rem", fontWeight: 700,
              color: "#f8f4ee", margin: 0,
            }}>{exp.role}</h3>
          </div>

          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "1.6rem", flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.85rem", color: exp.accent, fontWeight: 600 }}>{exp.company}</span>
            <span style={{ color: "rgba(248,244,238,0.2)", fontSize: "0.8rem" }}>·</span>
            <span style={{ fontSize: "0.8rem", color: "rgba(248,244,238,0.45)" }}>{exp.location}</span>
          </div>

          {/* Bullet points */}
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.6rem 0" }}>
            {exp.points.map((p, i) => (
              <li key={i} style={{
                display: "flex", gap: "0.75rem", marginBottom: "0.8rem", alignItems: "flex-start",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateX(0)" : "translateX(-12px)",
                transition: `opacity 0.5s ease ${index * 0.18 + 0.3 + i * 0.1}s, transform 0.5s ease ${index * 0.18 + 0.3 + i * 0.1}s`,
              }}>
                <span style={{ color: exp.accent, flexShrink: 0, marginTop: "0.35rem", fontSize: "0.5rem", opacity: 0.9 }}>◆</span>
                <span style={{ fontSize: "0.875rem", color: "rgba(248,244,238,0.65)", lineHeight: 1.8, fontWeight: 300 }}>{p}</span>
              </li>
            ))}
          </ul>

          {/* Tech tags */}
          <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
            {exp.tech.map(t => (
              <span key={t} style={{
                fontSize: "0.72rem", padding: "0.3rem 0.8rem",
                background: `${exp.accent}14`,
                border: `1px solid ${exp.accent}44`,
                color: exp.accent,
                borderRadius: "20px", fontWeight: 500,
                letterSpacing: "0.03em",
                transition: "background 0.2s",
              }}
                onMouseEnter={e => (e.currentTarget as HTMLSpanElement).style.background = `${exp.accent}28`}
                onMouseLeave={e => (e.currentTarget as HTMLSpanElement).style.background = `${exp.accent}14`}
              >{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref: headerRef, inView: headerInView } = useInView(0.3);

  return (
    <section id="experience" style={{
      background: "linear-gradient(180deg, #060e1a 0%, #0a1628 60%, #060e1a 100%)",
      padding: "4.5rem 2rem", position: "relative", overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: "linear-gradient(rgba(200,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />

      {/* Floating orbs */}
      <div style={{ position: "absolute", top: "10%", left: "-10%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "-5%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(129,140,248,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Section header */}
        <div ref={headerRef} style={{
          marginBottom: "2.5rem",
          opacity: headerInView ? 1 : 0,
          transform: headerInView ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
            <span style={{ width: "28px", height: "1px", background: "#c8a96e", display: "block" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 500 }}>Career</span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.2rem, 4vw, 3rem)", fontWeight: 700,
            color: "#f8f4ee", margin: 0,
          }}>Work Experience</h2>
          <p style={{ marginTop: "0.8rem", color: "rgba(248,244,238,0.4)", fontSize: "0.9rem", fontWeight: 300 }}>
            Where I&apos;ve built, shipped, and grown.
          </p>
        </div>

        {/* Timeline */}
        <div>
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes dotPulse0 { 0%,100%{box-shadow:0 0 0 4px rgba(74,222,128,0.2),0 0 20px #4ade8066} 50%{box-shadow:0 0 0 8px rgba(74,222,128,0.08),0 0 32px #4ade8099} }
        @keyframes dotPulse1 { 0%,100%{box-shadow:0 0 0 4px rgba(200,169,110,0.2),0 0 20px #c8a96e66} 50%{box-shadow:0 0 0 8px rgba(200,169,110,0.08),0 0 32px #c8a96e99} }
        @keyframes dotPulse2 { 0%,100%{box-shadow:0 0 0 4px rgba(129,140,248,0.2),0 0 20px #818cf866} 50%{box-shadow:0 0 0 8px rgba(129,140,248,0.08),0 0 32px #818cf899} }
        @media(max-width:640px){ section#experience { padding: 5rem 1.2rem !important; } }
      `}</style>
    </section>
  );
}
