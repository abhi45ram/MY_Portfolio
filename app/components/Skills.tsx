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

const skillGroups = [
  { category: "Languages",    icon: "</>", accent: "#f87171", skills: ["Java", "JavaScript", "TypeScript", "C++"] },
  { category: "Frontend",     icon: "◻",   accent: "#38bdf8", skills: ["React", "Angular", "Next.js", "Redux", "HTML", "CSS", "Material UI"] },
  { category: "Backend",      icon: "⚙",   accent: "#4ade80", skills: ["Spring Boot", "Hibernate", "Node.js", "Express.js", "Microservices"] },
  { category: "Databases",    icon: "◈",   accent: "#fb923c", skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  { category: "Tools & Cloud",icon: "⬡",   accent: "#c8a96e", skills: ["Git", "GitHub", "Docker", "AWS", "vs-code"] },
  { category: "Concepts",     icon: "⊞",   accent: "#818cf8", skills: ["OOP", "Multithreading", "Design Patterns", "SDLC", "REST APIs"] },
];

const achievements = [
  { title: "Global Rank #1", sub: "CodeChef July Long Div. 2022",      icon: "🏆", accent: "#fbbf24" },
  { title: "AIR 1341",       sub: "Codekaze 2023 — 50,000+ participants", icon: "🎯", accent: "#c8a96e" },
  { title: "3★ CodeChef",    sub: "Rating 1670 · 4★ HackerRank C++",   icon: "⭐", accent: "#38bdf8" },
  { title: "1000+ Problems", sub: "LeetCode · GFG · Coding Ninjas",     icon: "💡", accent: "#4ade80" },
];

function SkillCard({ group, index, inView }: { group: typeof skillGroups[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [iconSpin, setIconSpin] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current; if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setRot({ x: -dy * 6, y: dx * 6 });
  };
  const onMouseLeave = () => { setRot({ x: 0, y: 0 }); setHovered(false); setIconSpin(false); };
  const onMouseEnter = () => { setHovered(true); setIconSpin(true); };

  return (
    <div style={{ perspective: "900px" }}>
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          position: "relative", borderRadius: "14px", padding: "1.8rem",
          overflow: "hidden", cursor: "default",
          background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
          borderTop: `1px solid ${hovered ? group.accent + "66" : group.accent + "22"}`,
          borderRight: `1px solid ${hovered ? group.accent + "66" : group.accent + "22"}`,
          borderBottom: `1px solid ${hovered ? group.accent + "66" : group.accent + "22"}`,
          borderLeft: `1px solid ${hovered ? group.accent + "66" : group.accent + "22"}`,
          opacity: inView ? 1 : 0,
          transform: inView
            ? `perspective(900px) rotateX(${rot.x}deg) rotateY(${rot.y}deg) translateY(${hovered ? -6 : 0}px)`
            : "translateY(40px)",
          transition: hovered
            ? "opacity 0.6s ease, border-color 0.3s, box-shadow 0.3s"
            : `opacity 0.6s ease ${index * 0.09}s, transform 0.6s ease ${index * 0.09}s, border-color 0.3s, box-shadow 0.3s`,
          boxShadow: hovered
            ? `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${group.accent}22`
            : "0 2px 20px rgba(0,0,0,0.25)",
          willChange: "transform",
        }}
      >
        {/* Animated rotating conic gradient border glow */}
        {hovered && (
          <div style={{
            position: "absolute", inset: "-1px", borderRadius: "14px",
            background: `conic-gradient(from var(--angle, 0deg), transparent 70%, ${group.accent}88 80%, transparent 90%)`,
            animation: "rotateBorder 2.5s linear infinite",
            pointerEvents: "none", zIndex: 0,
          }} />
        )}

        {/* Inner mask to keep bg clean */}
        <div style={{
          position: "absolute", inset: "1px", borderRadius: "13px",
          background: "linear-gradient(135deg, #0c1829 0%, #091220 100%)",
          zIndex: 0,
        }} />

        {/* Glow blob top-right */}
        <div style={{
          position: "absolute", top: "-30px", right: "-30px",
          width: "120px", height: "120px", borderRadius: "50%",
          background: `radial-gradient(circle, ${group.accent}28 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0.4, transition: "opacity 0.4s",
          zIndex: 1, pointerEvents: "none",
        }} />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2 }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.3rem" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "8px",
              background: `${group.accent}18`,
              borderTop: `1px solid ${group.accent}55`,
              borderRight: `1px solid ${group.accent}55`,
              borderBottom: `1px solid ${group.accent}55`,
              borderLeft: `1px solid ${group.accent}55`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.9rem", color: group.accent, fontFamily: "monospace",
              flexShrink: 0,
              transform: iconSpin ? "rotate(360deg)" : "rotate(0deg)",
              transition: "transform 0.6s cubic-bezier(0.34,1.56,0.64,1)",
              boxShadow: hovered ? `0 0 12px ${group.accent}55` : "none",
            }}>{group.icon}</div>
            <span style={{
              fontSize: "0.74rem", textTransform: "uppercase",
              letterSpacing: "0.13em", color: "#f8f4ee", fontWeight: 700,
            }}>{group.category}</span>
          </div>

          {/* Skill pills with wave cascade */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {group.skills.map((skill, si) => (
              <SkillPill
                key={skill} skill={skill} accent={group.accent}
                delay={index * 0.09 + si * 0.055}
                inView={inView}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillPill({ skill, accent, delay, inView }: { skill: string; accent: string; delay: number; inView: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "0.32rem 0.85rem", fontSize: "0.76rem",
        background: hov ? `${accent}28` : `${accent}10`,
        borderTop: `1px solid ${hov ? accent + "99" : accent + "33"}`,
        borderRight: `1px solid ${hov ? accent + "99" : accent + "33"}`,
        borderBottom: `1px solid ${hov ? accent + "99" : accent + "33"}`,
        borderLeft: `1px solid ${hov ? accent + "99" : accent + "33"}`,
        color: hov ? accent : "rgba(248,244,238,0.55)",
        borderRadius: "20px", fontWeight: 500, cursor: "default",
        boxShadow: hov ? `0 0 14px ${accent}44, inset 0 1px 0 ${accent}22` : "none",
        opacity: inView ? 1 : 0,
        transform: inView ? (hov ? "translateY(-2px) scale(1.06)" : "translateY(0) scale(1)") : "translateY(10px) scale(0.9)",
        transition: `opacity 0.45s ease ${delay}s, transform 0.3s cubic-bezier(0.34,1.56,0.64,1), background 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s`,
        display: "inline-block",
      }}
    >{skill}</span>
  );
}

export default function Skills() {
  const { ref: headerRef, inView: headerIn } = useInView(0.3);
  const { ref: gridRef,   inView: gridIn }   = useInView(0.06);
  const { ref: achRef,    inView: achIn }    = useInView(0.15);

  return (
    <section id="skills" style={{
      background: "linear-gradient(180deg, #060e1a 0%, #0a1628 60%, #060e1a 100%)",
      padding: "4.5rem 2rem", position: "relative", overflow: "hidden",
    }}>
      {/* Grid texture */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.022,
        backgroundImage: "linear-gradient(rgba(200,169,110,1) 1px,transparent 1px),linear-gradient(90deg,rgba(200,169,110,1) 1px,transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none",
      }} />

      {/* Floating orbs */}
      <div style={{ position:"absolute",top:"12%",left:"-8%",width:"380px",height:"380px",borderRadius:"50%",background:"radial-gradient(circle,rgba(56,189,248,0.05) 0%,transparent 70%)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"18%",right:"-5%",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(circle,rgba(74,222,128,0.05) 0%,transparent 70%)",pointerEvents:"none" }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div ref={headerRef} style={{
          marginBottom: "2.5rem",
          opacity: headerIn ? 1 : 0,
          transform: headerIn ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
            <span style={{ width: "28px", height: "1px", background: "#c8a96e", display: "block" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 500 }}>Expertise</span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.2rem, 4vw, 3rem)", fontWeight: 700,
            color: "#f8f4ee", margin: 0,
          }}>Technical Skills</h2>
          <p style={{ marginTop: "0.8rem", color: "rgba(248,244,238,0.4)", fontSize: "0.9rem", fontWeight: 300 }}>
            Technologies I work with daily.
          </p>
        </div>

        {/* Cards grid */}
        <div ref={gridRef} style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.3rem", marginBottom: "3rem",
        }}>
          {skillGroups.map((g, i) => (
            <SkillCard key={g.category} group={g} index={i} inView={gridIn} />
          ))}
        </div>

        {/* Achievements */}
        <div ref={achRef}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.8rem",
            opacity: achIn ? 1 : 0,
            transform: achIn ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}>
            <span style={{ width: "20px", height: "1px", background: "#c8a96e", display: "block" }} />
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#c8a96e", fontWeight: 500 }}>Achievements</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
            {achievements.map((a, i) => (
              <AchievementCard key={a.title} a={a} index={i} inView={achIn} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @property --angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
        @keyframes rotateBorder { to { --angle: 360deg; } }
        @media(max-width:640px){ section#skills { padding: 5rem 1.2rem !important; } }
      `}</style>
    </section>
  );
}

function AchievementCard({ a, index, inView }: { a: typeof achievements[0]; index: number; inView: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov
          ? `linear-gradient(135deg, ${a.accent}14 0%, rgba(255,255,255,0.02) 100%)`
          : "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
        borderTop: `2px solid ${a.accent}`,
        borderRight: `1px solid ${hov ? a.accent + "66" : a.accent + "33"}`,
        borderBottom: `1px solid ${hov ? a.accent + "66" : a.accent + "33"}`,
        borderLeft: `1px solid ${hov ? a.accent + "66" : a.accent + "33"}`,
        borderRadius: "12px", padding: "1.6rem",
        opacity: inView ? 1 : 0,
        transform: inView
          ? hov ? "translateY(-5px) scale(1.02)" : "translateY(0) scale(1)"
          : "translateY(24px) scale(0.96)",
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.35s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s, background 0.3s, box-shadow 0.3s`,
        boxShadow: hov ? `0 12px 40px rgba(0,0,0,0.4), 0 0 24px ${a.accent}22` : "none",
        cursor: "default",
      }}
    >
      <div style={{
        fontSize: "1.6rem", marginBottom: "0.6rem",
        display: "inline-block",
        transform: hov ? "scale(1.2) rotate(-8deg)" : "scale(1) rotate(0deg)",
        transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
      }}>{a.icon}</div>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "1.1rem", color: a.accent,
        fontWeight: 700, marginBottom: "0.35rem",
      }}>{a.title}</div>
      <div style={{ fontSize: "0.74rem", color: "rgba(248,244,238,0.4)", fontWeight: 300, lineHeight: 1.5 }}>{a.sub}</div>
    </div>
  );
}
