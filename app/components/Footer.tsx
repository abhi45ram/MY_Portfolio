export default function Footer() {
  return (
    <footer style={{ background: "#060e1a", padding: "1.8rem 2rem", borderTop: "1px solid rgba(200,169,110,0.1)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: "#c8a96e", fontWeight: 600 }}>
          Abhishek Ramgoliyan
        </span>
        <span style={{ fontSize: "0.78rem", color: "rgba(248,244,238,0.3)", fontWeight: 300 }}>
          © AR
        </span>
      </div>
    </footer>
  );
}
