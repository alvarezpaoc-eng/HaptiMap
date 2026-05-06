"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// ─── TIPOS ────────────────────────────────────────────────────────────────────
type MapConfig = {
  elementos: string[];
  relieve: string;
  braille: string;
  detalle: string;
};

type Transform = {
  scale: number;
  x: number;
  y: number;
};

const ELEMENTO_LABELS: Record<string, string> = {
  rutas: "Rutas accesibles",
  banos: "Baños",
  salidas: "Salidas",
  ascensores: "Ascensores",
};

const ELEMENTO_ICONS: Record<string, string> = {
  rutas:      "M3 12h18M3 6l9-3 9 3M3 18l9 3 9-3",
  banos:      "M12 2a4 4 0 0 1 4 4v1h1a2 2 0 0 1 2 2v10H5V9a2 2 0 0 1 2-2h1V6a4 4 0 0 1 4-4Z",
  salidas:    "M17 8l4 4m0 0l-4 4m4-4H3",
  ascensores: "M12 19V5M5 12l7-7 7 7",
};

// ─── HOOK: leer localStorage ─────────────────────────────────────────────────
function useMapData() {
  const [image, setImage] = useState<string | null>(null);
  const [config, setConfig] = useState<MapConfig | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const img = sessionStorage.getItem("previewImage");
      const cfg = sessionStorage.getItem("mapConfig");
      setImage(img);
      setConfig(cfg ? JSON.parse(cfg) : null);
    } catch {
      setImage(null);
      setConfig(null);
    }
    setLoaded(true);
  }, []);

  return { image, config, loaded };
}

// ─── VISOR INTERACTIVO ────────────────────────────────────────────────────────
function MapViewer({ image }: { image: string }) {
  const [transform, setTransform] = useState<Transform>({ scale: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Zoom con scroll
  const onWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.12 : 0.12;
    setTransform((prev) => {
      const next = Math.min(4, Math.max(1, prev.scale + delta));
      // Si vuelve a escala 1, resetear posición
      if (next === 1) return { scale: 1, x: 0, y: 0 };
      return { ...prev, scale: next };
    });
  }, []);

  // Drag
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if (transform.scale <= 1) return;
    setDragging(true);
    setStartPos({ x: e.clientX, y: e.clientY });
    setOrigin({ x: transform.x, y: transform.y });
  }, [transform]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging) return;
    const dx = e.clientX - startPos.x;
    const dy = e.clientY - startPos.y;
    setTransform((prev) => ({ ...prev, x: origin.x + dx, y: origin.y + dy }));
  }, [dragging, startPos, origin]);

  const onMouseUp = useCallback(() => setDragging(false), []);
  const onMouseLeave = useCallback(() => setDragging(false), []);

  const resetView = () => setTransform({ scale: 1, x: 0, y: 0 });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {/* Toolbar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 18px", background: "white", borderBottom: "1px solid #f1f5f9", borderRadius: "20px 20px 0 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {/* Zoom out */}
          <button
            onClick={() => setTransform((p) => { const s = Math.max(1, p.scale - 0.25); return s === 1 ? { scale: 1, x: 0, y: 0 } : { ...p, scale: s }; })}
            style={toolBtn}
            title="Alejar"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="5" stroke="#64748b" strokeWidth="1.3" /><path d="M9 9l3 3M4 6h4" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" /></svg>
          </button>
          {/* Scale indicator */}
          <span style={{ fontSize: 12, fontWeight: 700, color: "#6366f1", background: "#ede9fe", padding: "3px 10px", borderRadius: 8, minWidth: 48, textAlign: "center" }}>
            {Math.round(transform.scale * 100)}%
          </span>
          {/* Zoom in */}
          <button
            onClick={() => setTransform((p) => ({ ...p, scale: Math.min(4, p.scale + 0.25) }))}
            style={toolBtn}
            title="Acercar"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="5" stroke="#64748b" strokeWidth="1.3" /><path d="M9 9l3 3M4 6h4M6 4v4" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" /></svg>
          </button>
          <div style={{ width: 1, height: 20, background: "#f1f5f9", margin: "0 4px" }} />
          {/* Reset */}
          <button onClick={resetView} style={toolBtn} title="Restablecer vista">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7a5 5 0 1 1 1.5 3.5" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" /><path d="M2 11V7h4" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: "#94a3b8" }}>
            {transform.scale > 1 ? "Arrastra para mover · " : ""}Scroll para hacer zoom
          </span>
          {/* Filter badges */}
          <span style={filterBadge("Escala de grises")}>Escala de grises</span>
          <span style={filterBadge("Alto contraste")}>Alto contraste</span>
          <span style={filterBadge("Relieve 3D")}>Relieve 3D</span>
        </div>
      </div>

      {/* Visor */}
      <div
        ref={containerRef}
        onWheel={onWheel}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        style={{
          width: "100%",
          height: 480,
          background: "radial-gradient(ellipse at center, #e8edf5 0%, #d4dae6 100%)",
          borderRadius: "0 0 20px 20px",
          overflow: "hidden",
          position: "relative",
          cursor: transform.scale > 1 ? (dragging ? "grabbing" : "grab") : "default",
          userSelect: "none",
        }}
      >
        {/* Grid overlay */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18, pointerEvents: "none" }}>
          <defs>
            <pattern id="vgrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#6366f1" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vgrid)" />
        </svg>

        {/* Corner rulers */}
        {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h]) => (
          <div key={`${v}${h}`} style={{ position: "absolute", [v]: 12, [h]: 12, width: 20, height: 20, borderTop: v==="top" ? "2px solid rgba(99,102,241,0.3)" : "none", borderBottom: v==="bottom" ? "2px solid rgba(99,102,241,0.3)" : "none", borderLeft: h==="left" ? "2px solid rgba(99,102,241,0.3)" : "none", borderRight: h==="right" ? "2px solid rgba(99,102,241,0.3)" : "none", pointerEvents: "none" }} />
        ))}

        {/* Image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: visible ? 1 : 0,
            transition: dragging ? "none" : "opacity 0.6s ease, transform 0.15s ease",
          }}
        >
          <div
            style={{
              transform: `scale(${transform.scale}) translate(${transform.x / transform.scale}px, ${transform.y / transform.scale}px)`,
              transition: dragging ? "none" : "transform 0.15s ease",
              transformOrigin: "center center",
              willChange: "transform",
            }}
          >
            {/* Perspective wrapper */}
            <div style={{
              transform: "perspective(900px) rotateX(4deg)",
              transformOrigin: "center bottom",
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 30px 80px -10px rgba(0,0,0,0.35), 0 0 0 1px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}>
              {/* Tactile filter overlay */}
              <div style={{ position: "relative" }}>
                <img
                  src={image}
                  alt="Plano táctil"
                  draggable={false}
                  style={{
                    display: "block",
                    maxWidth: 520,
                    maxHeight: 360,
                    width: "auto",
                    height: "auto",
                    filter: "grayscale(100%) contrast(160%) brightness(0.9) drop-shadow(0 4px 12px rgba(0,0,0,0.4))",
                    userSelect: "none",
                  }}
                />
                {/* Emboss overlay to simulate relief */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.08) 50%, rgba(255,255,255,0.06) 100%)",
                  mixBlendMode: "overlay",
                  pointerEvents: "none",
                }} />
                {/* Top highlight */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "30%",
                  background: "linear-gradient(to bottom, rgba(255,255,255,0.08), transparent)",
                  pointerEvents: "none",
                }} />
              </div>
            </div>
          </div>
        </div>

        {/* Zoom hint on entry */}
        {transform.scale === 1 && (
          <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", background: "rgba(15,23,42,0.65)", backdropFilter: "blur(8px)", color: "white", fontSize: 11, fontWeight: 500, padding: "5px 14px", borderRadius: 99, pointerEvents: "none", whiteSpace: "nowrap" }}>
            🔍 Usa el scroll para hacer zoom
          </div>
        )}

        {/* Coordinate watermark */}
        <div style={{ position: "absolute", top: 12, left: 12, fontSize: 10, fontWeight: 700, color: "rgba(99,102,241,0.5)", fontFamily: "monospace", pointerEvents: "none" }}>
          HaptiMap Preview v1.0
        </div>
      </div>
    </div>
  );
}

// ─── EMPTY STATE ──────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div style={{ textAlign: "center", padding: "80px 32px", background: "white", borderRadius: 24, border: "1.5px dashed #e2e8f0" }}>
      <div style={{ width: 64, height: 64, borderRadius: 20, background: "#f8fafc", border: "1.5px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="4" width="20" height="20" rx="4" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d="M10 14h8M14 10v8" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 8 }}>No hay mapa para previsualizar</h3>
      <p style={{ fontSize: 14, color: "#94a3b8", maxWidth: 320, margin: "0 auto 28px", lineHeight: 1.6 }}>
        Parece que aún no has generado ningún mapa. Comienza el flujo desde el dashboard.
      </p>
      <Link href="/crear-mapa" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, color: "white", background: "#6366f1", padding: "11px 22px", borderRadius: 12, textDecoration: "none", boxShadow: "0 4px 14px rgba(99,102,241,0.3)" }}>
        + Crear mapa
      </Link>
    </div>
  );
}

// ─── CONFIG PANEL ─────────────────────────────────────────────────────────────
function ConfigPanel({ config }: { config: MapConfig }) {
  const labelMap: Record<string, Record<string, string>> = {
    relieve: { alto: "Alto", medio: "Medio", bajo: "Bajo" },
    braille: { si: "Sí", no: "No" },
    detalle: { basico: "Básico", intermedio: "Intermedio", avanzado: "Avanzado" },
  };

  const specs = [
    { label: "Nivel de relieve", value: labelMap.relieve[config.relieve] ?? config.relieve, icon: "M3 17l4-8 4 4 4-6 4 10", color: "#6366f1", bg: "#ede9fe" },
    { label: "Braille",          value: labelMap.braille[config.braille] ?? config.braille, icon: "M7 8h.01M11 8h.01M15 8h.01M7 12h.01M11 12h.01M15 12h.01", color: "#8b5cf6", bg: "#f3e8ff" },
    { label: "Nivel de detalle", value: labelMap.detalle[config.detalle] ?? config.detalle, icon: "M4 6h16M4 10h16M4 14h10M4 18h6", color: "#06b6d4", bg: "#cffafe" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Elementos */}
      <div style={{ background: "white", borderRadius: 18, border: "1px solid #f1f5f9", padding: "20px 22px", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", marginBottom: 14 }}>Elementos incluidos</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {(config.elementos ?? []).map((id) => (
            <div key={id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d={ELEMENTO_ICONS[id] ?? "M12 12h.01"} stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{ELEMENTO_LABELS[id] ?? id}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginLeft: "auto" }}>
                <circle cx="7" cy="7" r="6" fill="#dcfce7" />
                <path d="M4 7l2 2 4-4" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          ))}
          {(!config.elementos || config.elementos.length === 0) && (
            <p style={{ fontSize: 13, color: "#94a3b8" }}>Ningún elemento seleccionado</p>
          )}
        </div>
      </div>

      {/* Specs */}
      <div style={{ background: "white", borderRadius: 18, border: "1px solid #f1f5f9", padding: "20px 22px", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", marginBottom: 14 }}>Configuración de impresión</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {specs.map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path d={s.icon} stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={{ fontSize: 13, color: "#64748b" }}>{s.label}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#1e293b", background: "#f8fafc", padding: "3px 10px", borderRadius: 8, border: "1px solid #e2e8f0" }}>{s.value || "—"}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Estimated stats */}
      <div style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", borderRadius: 18, padding: "20px 22px" }}>
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "rgba(255,255,255,0.7)", marginBottom: 14 }}>Estimación de impresión</p>
        {[
          { label: "Tiempo estimado", value: "~3h 20min" },
          { label: "Material PLA",    value: "~48g" },
          { label: "Dimensiones",     value: "30 × 21 cm" },
        ].map((row) => (
          <div key={row.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.75)" }}>{row.label}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "white" }}>{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const toolBtn: React.CSSProperties = {
  background: "white",
  border: "1px solid #e2e8f0",
  borderRadius: 8,
  width: 30,
  height: 30,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  transition: "border-color 0.15s, background 0.15s",
};

function filterBadge(label: string): React.CSSProperties {
  return {
    fontSize: 10,
    fontWeight: 700,
    color: "#6366f1",
    background: "#ede9fe",
    padding: "3px 8px",
    borderRadius: 6,
    whiteSpace: "nowrap" as const,
  };
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function PreviewPage() {
  const router = useRouter();
  const { image, config, loaded } = useMapData();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (loaded) {
      const t = setTimeout(() => setVisible(true), 80);
      return () => clearTimeout(t);
    }
  }, [loaded]);

  const handleSendToProduction = () => {
    router.push("/confirmacion");
  };

  const hasData = image && config;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8FAFC",
        fontFamily: "'DM Sans', system-ui, sans-serif",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button:hover { opacity: 0.92; }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ background: "white", borderBottom: "1px solid #f1f5f9", padding: "0 28px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 40 }}>
        <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 10px rgba(99,102,241,0.35)" }}>
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="6" fill="white" fillOpacity="0.25" />
              <circle cx="9" cy="9" r="2.5" fill="white" />
              <path d="M9 1v3M9 14v3M1 9h3M14 9h3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.3px" }}>HaptiMap</span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Link href="/dashboard" style={{ fontSize: 13, fontWeight: 500, color: "#64748b", textDecoration: "none", display: "flex", alignItems: "center", gap: 4, padding: "7px 14px", borderRadius: 10, border: "1px solid #e2e8f0", background: "white", transition: "border-color 0.15s" }}>
            ← Volver al dashboard
          </Link>
          {hasData && (
            <button
              onClick={handleSendToProduction}
              style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 700, color: "white", background: "#6366f1", border: "none", padding: "8px 18px", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 3px 10px rgba(99,102,241,0.35)", transition: "transform 0.15s, box-shadow 0.15s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 18px rgba(99,102,241,0.45)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 3px 10px rgba(99,102,241,0.35)"; }}
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 10.5L6.5 2l4.5 8.5H2Z" stroke="white" strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M6.5 7.5V5" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              Enviar a Producción 3D
            </button>
          )}
        </div>
      </header>

      {/* ── MAIN ── */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 28px 64px" }}>

        {/* Hero */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "white", border: "1px solid #e0e7ff", color: "#6366f1", fontSize: 12, fontWeight: 600, padding: "5px 13px", borderRadius: 999, marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 0 2px rgba(74,222,128,0.3)", display: "inline-block" }} />
            Mapa generado correctamente
          </div>
          <h1 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.8px", marginBottom: 8, lineHeight: 1.2 }}>
            Tu mapa táctil está listo
          </h1>
          <p style={{ fontSize: 15, color: "#64748b", maxWidth: 560, lineHeight: 1.7 }}>
            Revisa la previsualización de tu plano transformado. Usa el zoom y el arrastre para explorar cada detalle antes de enviarlo a impresión 3D.
          </p>
        </div>

        {!loaded ? (
          // Skeleton loader
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24 }}>
            <div style={{ background: "#f1f5f9", borderRadius: 20, height: 540, animation: "pulse 1.5s ease infinite" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ background: "#f1f5f9", borderRadius: 18, height: 160 }} />
              <div style={{ background: "#f1f5f9", borderRadius: 18, height: 180 }} />
            </div>
          </div>
        ) : !hasData ? (
          <EmptyState />
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, alignItems: "start" }}>

            {/* Left: Viewer */}
            <div>
              <div style={{ background: "white", borderRadius: 20, border: "1px solid #e2e8f0", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                <MapViewer image={image} />
              </div>

              {/* Action bar below viewer */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16, flexWrap: "wrap", gap: 12 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ ...ghostBtn, display: "flex", alignItems: "center", gap: 6 }}>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1v8M3 5.5l3.5 3.5L10 5.5" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    Descargar PNG
                  </button>
                  <button style={{ ...ghostBtn, display: "flex", alignItems: "center", gap: 6 }}>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 1H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V4L8 1Z" stroke="#64748b" strokeWidth="1.3" strokeLinejoin="round" /><path d="M8 1v3h3" stroke="#64748b" strokeWidth="1.3" strokeLinejoin="round" /></svg>
                    Exportar STL
                  </button>
                </div>

                <button
                  onClick={handleSendToProduction}
                  style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, color: "white", background: "#6366f1", border: "none", padding: "11px 24px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 14px rgba(99,102,241,0.35)", transition: "transform 0.2s, box-shadow 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(99,102,241,0.45)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(99,102,241,0.35)"; }}
                >
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M7.5 1L13 10.5H2L7.5 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M7.5 6v3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="7.5" cy="10.5" r="0.75" fill="white" />
                  </svg>
                  Enviar a Producción 3D
                </button>
              </div>
            </div>

            {/* Right: Config panel */}
            <div>
              <ConfigPanel config={config} />
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}

const ghostBtn: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: "#64748b",
  background: "white",
  border: "1px solid #e2e8f0",
  padding: "9px 16px",
  borderRadius: 10,
  cursor: "pointer",
  fontFamily: "inherit",
  transition: "border-color 0.15s, color 0.15s",
};