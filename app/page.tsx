"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(255,255,255,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #f1f5f9" : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(99,102,241,0.35)" }}>
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="6" fill="white" fillOpacity="0.25" />
              <circle cx="9" cy="9" r="2.5" fill="white" />
              <path d="M9 1v3M9 14v3M1 9h3M14 9h3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#1e293b", letterSpacing: "-0.3px" }}>HaptiMap</span>
        </Link>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {["Funciones", "Precios", "Docs"].map((item) => (
            <a key={item} href="#" style={{ fontSize: 14, fontWeight: 500, color: "#64748b", padding: "6px 12px", borderRadius: 8, textDecoration: "none", transition: "color 0.15s, background 0.15s" }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#1e293b"; (e.target as HTMLElement).style.background = "#f1f5f9"; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#64748b"; (e.target as HTMLElement).style.background = "transparent"; }}>
              {item}
            </a>
          ))}
        </div>

        {/* CTAs — ambos van a /login */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Link href="/login" style={{ fontSize: 14, fontWeight: 500, color: "#475569", padding: "8px 16px", borderRadius: 10, textDecoration: "none", transition: "background 0.15s" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#f1f5f9")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}>
            Iniciar sesión
          </Link>
          <Link href="/login" style={{ fontSize: 14, fontWeight: 600, color: "white", background: "#6366f1", padding: "8px 18px", borderRadius: 10, textDecoration: "none", boxShadow: "0 2px 8px rgba(99,102,241,0.3)", transition: "transform 0.15s, box-shadow 0.15s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(99,102,241,0.4)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(99,102,241,0.3)"; }}>
            Empezar gratis
          </Link>
        </div>
      </nav>
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ paddingTop: 120, paddingBottom: 96, paddingLeft: 24, paddingRight: 24, background: "#F8FAFC", backgroundImage: `radial-gradient(at 20% 30%, hsla(250,89%,93%,0.6) 0px, transparent 50%), radial-gradient(at 80% 10%, hsla(239,82%,94%,0.5) 0px, transparent 50%), radial-gradient(at 60% 90%, hsla(246,80%,95%,0.4) 0px, transparent 50%)`, overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(165,180,252,0.25)", filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -60, left: -80, width: 320, height: 320, borderRadius: "50%", background: "rgba(196,181,253,0.2)", filter: "blur(60px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "row", alignItems: "center", gap: 64, flexWrap: "wrap", position: "relative" }}>
        {/* Text */}
        <div style={{ flex: "1 1 340px", minWidth: 300 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "white", border: "1px solid #e0e7ff", color: "#6366f1", fontSize: 12, fontWeight: 600, padding: "6px 14px", borderRadius: 999, marginBottom: 28, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1", animation: "pulse 2s infinite" }} />
            Accesibilidad impulsada por IA
          </div>

          <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, color: "#0f172a", lineHeight: 1.1, letterSpacing: "-1.5px", marginBottom: 20 }}>
            Mapas táctiles{" "}
            <span style={{ color: "#6366f1" }}>en 3D</span>
            <br />para espacios
            <br />accesibles
          </h1>

          <p style={{ fontSize: 17, color: "#64748b", lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
            Diseña, personaliza e imprime mapas táctiles tridimensionales que guíen a personas con discapacidad visual por cualquier espacio — museos, hospitales, escuelas y más.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {/* ← Botón "Crear mapa" → /login */}
            <Link href="/login" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: "white", background: "#6366f1", padding: "13px 26px", borderRadius: 14, textDecoration: "none", boxShadow: "0 4px 16px rgba(99,102,241,0.35)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(99,102,241,0.45)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(99,102,241,0.35)"; }}>
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path d="M7.5 2v11M2 7.5h11" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Crear mapa
            </Link>
            <a href="#features" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 500, color: "#475569", background: "white", border: "1px solid #e2e8f0", padding: "13px 26px", borderRadius: 14, textDecoration: "none" }}>
              Ver cómo funciona →
            </a>
          </div>

          <p style={{ marginTop: 20, fontSize: 13, color: "#94a3b8" }}>
            Más de <strong style={{ color: "#475569" }}>1,200 mapas</strong> creados en 40+ instituciones
          </p>
        </div>

        {/* Illustration */}
        <div style={{ flex: "1 1 340px", display: "flex", justifyContent: "center" }}>
          <div style={{ width: "100%", maxWidth: 400, aspectRatio: "1", background: "white", borderRadius: 24, border: "1px solid #e2e8f0", boxShadow: "0 24px 64px -12px rgba(99,102,241,0.15), 0 8px 24px rgba(0,0,0,0.06)", padding: 24, display: "flex", flexDirection: "column", animation: "float 6s ease-in-out infinite" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
              {["#fca5a5","#fde68a","#86efac"].map((c, i) => (
                <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
              ))}
              <div style={{ marginLeft: 8, flex: 1, height: 20, borderRadius: 6, background: "#f1f5f9" }} />
            </div>
            <div style={{ flex: 1, background: "#f8fafc", borderRadius: 16, border: "1px solid #f1f5f9", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.2 }}>
                <defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#6366f1" strokeWidth="0.5" /></pattern></defs>
                <rect width="100%" height="100%" fill="url(#g)" />
              </svg>
              <svg width="200" height="170" viewBox="0 0 200 170" fill="none" style={{ animation: "floatSlow 8s ease-in-out infinite" }}>
                <polygon points="60,88 100,66 140,88 100,110" fill="#6366f1" />
                <polygon points="60,88 60,128 100,150 100,110" fill="#4338ca" />
                <polygon points="140,88 140,128 100,150 100,110" fill="#818cf8" />
                <polygon points="22,70 50,54 78,70 50,86" fill="#a5b4fc" />
                <polygon points="22,70 22,94 50,110 50,86" fill="#6366f1" />
                <polygon points="78,70 78,94 50,110 50,86" fill="#c7d2fe" />
                <polygon points="122,54 150,38 178,54 150,70" fill="#818cf8" />
                <polygon points="122,54 122,78 150,94 150,70" fill="#6366f1" />
                <polygon points="178,54 178,78 150,94 150,70" fill="#c7d2fe" />
                <path d="M50 98 Q75 116 100 110" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
                <path d="M150 82 Q128 98 100 110" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
                <circle cx="50" cy="98" r="3" fill="#6366f1" />
                <circle cx="150" cy="82" r="3" fill="#6366f1" />
                <circle cx="100" cy="110" r="4.5" fill="#4338ca" />
              </svg>
              <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", border: "1px solid #e0e7ff", borderRadius: 10, padding: "5px 10px", fontSize: 11, fontWeight: 700, color: "#6366f1" }}>Sala Principal</div>
              <div style={{ position: "absolute", bottom: 10, left: 10, width: 30, height: 30, background: "rgba(255,255,255,0.9)", border: "1px solid #e2e8f0", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="#6366f1" strokeWidth="1" /><circle cx="7" cy="7" r="1.2" fill="#6366f1" /></svg>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <div style={{ flex: 1, height: 32, borderRadius: 10, background: "#f1f5f9" }} />
              <div style={{ width: 32, height: 32, borderRadius: 10, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v8M2 6h8" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        @keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </section>
  );
}

// ─── FEATURES ─────────────────────────────────────────────────────────────────
const features = [
  { icon: (<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="2" width="18" height="18" rx="5" stroke="#6366f1" strokeWidth="1.5" /><path d="M7 11l3 3 5-5" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>), tag: "Diseño", tagBg: "#ede9fe", tagColor: "#7c3aed", title: "Editor táctil intuitivo", desc: "Arrastra, escala y personaliza cada elemento del mapa. Agrega rutas, puntos de referencia y texturas diferenciadas para cada zona del espacio." },
  { icon: (<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 2L3 6v5c0 4.418 3.358 8.548 8 9.5C16.642 19.548 20 15.418 20 11V6L11 2Z" stroke="#6366f1" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8 11l2 2 4-4" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>), tag: "Exportación", tagBg: "#e0e7ff", tagColor: "#4338ca", title: "Listo para impresión 3D", desc: "Exporta en formato STL optimizado para impresoras 3D. Compatible con PLA, ABS y resinas flexibles para máxima durabilidad táctil." },
  { icon: (<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8" stroke="#6366f1" strokeWidth="1.5" /><circle cx="11" cy="8" r="2" stroke="#6366f1" strokeWidth="1.5" /><path d="M7 17c0-2.21 1.79-4 4-4s4 1.79 4 4" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" /></svg>), tag: "Colaboración", tagBg: "#dbeafe", tagColor: "#1d4ed8", title: "Equipos en tiempo real", desc: "Trabaja con tu equipo simultáneamente. Comparte proyectos, deja comentarios y mantén historial de versiones de cada mapa." },
];

function Features() {
  return (
    <section id="features" style={{ padding: "96px 24px", background: "#F8FAFC" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #e2e8f0", fontSize: 12, fontWeight: 600, color: "#64748b", padding: "6px 14px", borderRadius: 999, marginBottom: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>✦ Funcionalidades</div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: "#0f172a", letterSpacing: "-1px", marginBottom: 14, lineHeight: 1.2 }}>
            Todo lo que necesitas para crear{" "}<span style={{ color: "#6366f1" }}>mapas accesibles</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>Desde el diseño hasta la impresión, HaptiMap cubre cada etapa del proceso.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} style={{ background: "white", border: "1px solid #f1f5f9", borderRadius: 20, padding: 28, boxShadow: "0 2px 12px rgba(0,0,0,0.04)", transition: "transform 0.25s ease, box-shadow 0.25s ease", position: "relative", overflow: "hidden" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px -8px rgba(99,102,241,0.18)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)"; }}>
              <div style={{ position: "absolute", top: -24, right: -24, width: 96, height: 96, borderRadius: "50%", background: "linear-gradient(135deg, #ede9fe, #e0e7ff)", opacity: 0.5 }} />
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "white", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", position: "relative" }}>{f.icon}</div>
              <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", background: f.tagBg, color: f.tagColor, padding: "3px 10px", borderRadius: 6, marginBottom: 10 }}>{f.tag}</span>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: "#0f172a", marginBottom: 10, lineHeight: 1.3 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7, marginBottom: 20 }}>{f.desc}</p>
              <a href="#" style={{ fontSize: 13, fontWeight: 600, color: "#6366f1", textDecoration: "none" }}>Saber más →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const links: Record<string, string[]> = { Producto: ["Editor", "Exportación", "Plantillas", "Precios"], Empresa: ["Nosotros", "Blog", "Prensa", "Contacto"], Legal: ["Privacidad", "Términos", "Cookies"] };
  return (
    <footer style={{ background: "white", borderTop: "1px solid #f1f5f9" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6" fill="white" fillOpacity="0.25" /><circle cx="9" cy="9" r="2.5" fill="white" /></svg>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>HaptiMap</span>
            </div>
            <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6, maxWidth: 180 }}>Haciendo el mundo más accesible, un mapa a la vez.</p>
          </div>
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <h4 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", marginBottom: 16 }}>{cat}</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {items.map((item) => (
                  <li key={item}><a href="#" style={{ fontSize: 14, color: "#64748b", textDecoration: "none" }}>{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ paddingTop: 24, borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "#94a3b8" }}>© {new Date().getFullYear()} HaptiMap. Todos los derechos reservados.</p>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80" }} />
            <span style={{ fontSize: 12, color: "#94a3b8" }}>Todos los sistemas operativos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <main style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F8FAFC; }
      `}</style>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </main>
  );
}