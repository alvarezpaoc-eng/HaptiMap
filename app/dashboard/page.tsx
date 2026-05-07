"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ─── TIPOS ────────────────────────────────────────────────────────────────────
type Order = {
  id: number;
  name: string;
  location: string;
  status: string;
  updated: string;
  color: string;
  blocks: number;
};

// ─── DATA SIMULADA ────────────────────────────────────────────────────────────
const maps = [
  { id: 1, name: "Museo Nacional de Arte",      location: "Sala A – Planta baja",      status: "Publicado",   updated: "Hace 2 días",    color: "#6366f1", blocks: 12 },
  { id: 2, name: "Hospital San Rafael",          location: "Urgencias – Piso 1",        status: "Borrador",    updated: "Hace 5 días",    color: "#8b5cf6", blocks: 8  },
  { id: 3, name: "Universidad Pública",          location: "Biblioteca Central",        status: "Publicado",   updated: "Hace 1 semana",  color: "#06b6d4", blocks: 20 },
  { id: 4, name: "Aeropuerto El Alto",           location: "Terminal Internacional",    status: "En revisión", updated: "Hace 3 días",    color: "#f59e0b", blocks: 31 },
  { id: 5, name: "Centro Comercial Megacenter",  location: "Planta 2 – Zona norte",    status: "Borrador",    updated: "Hoy",            color: "#10b981", blocks: 6  },
  { id: 6, name: "Parque Histórico Central",     location: "Sendero principal",         status: "Publicado",   updated: "Hace 2 semanas", color: "#ec4899", blocks: 14 },
];

const statusStyle: Record<string, { bg: string; color: string; dot: string }> = {
  "Publicado":     { bg: "#dcfce7", color: "#15803d", dot: "#4ade80" },
  "Borrador":      { bg: "#f1f5f9", color: "#64748b", dot: "#94a3b8" },
  "En revisión":   { bg: "#fef9c3", color: "#92400e", dot: "#fbbf24" },
  "En producción": { bg: "#ede9fe", color: "#6d28d9", dot: "#8b5cf6" },
};

const navItems = [
  { label: "Dashboard",   icon: "M3 5h18M3 12h18M3 19h18",                                                                                                           href: "/dashboard",  active: true  },
  { label: "Crear mapa",  icon: "M12 5v14M5 12h14",                                                                                                                  href: "/crear-mapa", active: false },
  { label: "Mis pedidos", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", href: "#",           active: false },
];

const stats = [
  { label: "Mapas totales",   value: "6",  sub: "+2 este mes",      color: "#6366f1", bg: "#ede9fe" },
  { label: "Publicados",      value: "3",  sub: "50% del total",    color: "#10b981", bg: "#dcfce7" },
  { label: "Bloques creados", value: "91", sub: "promedio 15/mapa", color: "#f59e0b", bg: "#fef9c3" },
  { label: "Instituciones",   value: "4",  sub: "activas",          color: "#06b6d4", bg: "#cffafe" },
];

// ─── ACTIVE ORDER CARD ────────────────────────────────────────────────────────
const PROGRESS_STEPS = [
  "Recibiendo plano...",
  "Analizando elementos...",
  "Generando relieve táctil...",
  "Añadiendo Braille...",
  "Optimizando para impresión 3D...",
  "Enviando a producción...",
];

function ActiveOrderCard({ order }: { order: Order }) {
  const [progressStep, setProgressStep] = useState(0);
  const [barWidth, setBarWidth]         = useState(8);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgressStep((s) => (s + 1) % PROGRESS_STEPS.length);
      setBarWidth((w) => (w >= 92 ? 8 : w + Math.floor(Math.random() * 8) + 4));
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ background: "white", border: "1.5px solid #e0e7ff", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(99,102,241,0.10)", animation: "fadeSlideIn 0.5s ease" }}>
      {/* Rainbow top bar */}
      <div style={{ height: 4, background: "linear-gradient(90deg,#6366f1,#8b5cf6,#06b6d4)" }} />

      <div style={{ padding: "22px 24px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Pulsing icon */}
            <div style={{ position: "relative", width: 44, height: 44, flexShrink: 0 }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "rgba(99,102,241,0.15)", animation: "ripple 1.8s ease-out infinite" }} />
              <div style={{ width: 44, height: 44, borderRadius: 13, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", boxShadow: "0 4px 12px rgba(99,102,241,0.35)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3L2 8l10 5 10-5-10-5Z" stroke="white" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M2 16l10 5 10-5" stroke="white" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M2 12l10 5 10-5" stroke="white" strokeWidth="1.7" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: "#6366f1", background: "#ede9fe", padding: "2px 8px", borderRadius: 6 }}>En producción 3D</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: "#94a3b8" }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 0 2px rgba(74,222,128,0.3)", display: "inline-block", animation: "pulse 1.5s ease infinite" }} />
                  En vivo
                </span>
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.3px" }}>{order.name}</h3>
              <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                <svg width="10" height="10" viewBox="0 0 11 11" fill="none"><path d="M5.5 1A3.5 3.5 0 0 1 9 4.5c0 2.5-3.5 5.5-3.5 5.5S2 7 2 4.5A3.5 3.5 0 0 1 5.5 1Z" stroke="#94a3b8" strokeWidth="1" /><circle cx="5.5" cy="4.5" r="1" fill="#94a3b8" /></svg>
                {order.location}
              </p>
            </div>
          </div>

          {/* Stats chips */}
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ textAlign: "center", background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: 12, padding: "10px 16px" }}>
              <p style={{ fontSize: 18, fontWeight: 800, color: "#6366f1", lineHeight: 1 }}>{order.blocks}</p>
              <p style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600, marginTop: 2 }}>BLOQUES</p>
            </div>
            <div style={{ textAlign: "center", background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: 12, padding: "10px 16px" }}>
              <p style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", lineHeight: 1 }}>~3h</p>
              <p style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600, marginTop: 2 }}>ESTIMADO</p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#6366f1", display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ animation: "spin 1.2s linear infinite" }}>
                <circle cx="6" cy="6" r="5" stroke="#e0e7ff" strokeWidth="2" />
                <path d="M6 1a5 5 0 0 1 5 5" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {PROGRESS_STEPS[progressStep]}
            </span>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#6366f1" }}>{barWidth}%</span>
          </div>
          <div style={{ height: 7, background: "#f1f5f9", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${barWidth}%`, background: "linear-gradient(90deg,#6366f1,#818cf8)", borderRadius: 99, transition: "width 1.5s ease" }} />
          </div>
        </div>

        {/* Step pills */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["Recibido", "Analizando", "En impresión", "Control calidad", "Listo"].map((step, i) => {
            const done   = i === 0;
            const active = i === 1;
            return (
              <div key={step} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: done ? "#16a34a" : active ? "#6366f1" : "#cbd5e1", background: done ? "#dcfce7" : active ? "#ede9fe" : "#f8fafc", border: `1px solid ${done ? "#bbf7d0" : active ? "#c4b5fd" : "#f1f5f9"}`, padding: "4px 10px", borderRadius: 99 }}>
                {done   && <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2 2 4-4" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                {active && <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#6366f1", animation: "pulse 1s infinite", display: "inline-block" }} />}
                {!done && !active && <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#e2e8f0", display: "inline-block" }} />}
                {step}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: (v: boolean) => void }) {
  return (
    <aside style={{ width: collapsed ? 64 : 220, minHeight: "100vh", background: "white", borderRight: "1px solid #f1f5f9", display: "flex", flexDirection: "column", transition: "width 0.25s ease", flexShrink: 0, position: "sticky", top: 0, alignSelf: "flex-start", overflow: "hidden" }}>
      <div style={{ padding: "20px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #f8fafc", minHeight: 64 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 3px 10px rgba(99,102,241,0.35)" }}>
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="6" fill="white" fillOpacity="0.25" />
            <circle cx="9" cy="9" r="2.5" fill="white" />
            <path d="M9 1v3M9 14v3M1 9h3M14 9h3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        {!collapsed && <span style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.3px", whiteSpace: "nowrap" }}>HaptiMap</span>}
        <button onClick={() => setCollapsed(!collapsed)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 4, borderRadius: 6, display: "flex", flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={collapsed ? "M6 4l4 4-4 4" : "M10 4l-4 4 4 4"} stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map((item) => (
          <Link key={item.label} href={item.href} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 10, textDecoration: "none", background: item.active ? "#ede9fe" : "transparent", color: item.active ? "#6366f1" : "#64748b", fontWeight: item.active ? 700 : 500, fontSize: 14, transition: "background 0.15s, color 0.15s", whiteSpace: "nowrap", overflow: "hidden" }}
            onMouseEnter={(e) => { if (!item.active) { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.color = "#1e293b"; } }}
            onMouseLeave={(e) => { if (!item.active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#64748b"; } }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <path d={item.icon} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {!collapsed && item.label}
          </Link>
        ))}
      </nav>
      <div style={{ padding: "12px 8px", borderTop: "1px solid #f1f5f9" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 10, background: "#f8fafc" }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>A</span>
          </div>
          {!collapsed && (
            <div style={{ overflow: "hidden" }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Ana García</p>
              <p style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" }}>Pro plan</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [collapsed, setCollapsed]     = useState(false);
  const [search, setSearch]           = useState("");
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [allMaps, setAllMaps]         = useState(maps);

  // Lee pedidos desde localStorage (donde /confirmacion los guarda)
  useEffect(() => {
    try {
      const stored = localStorage.getItem("orders");
      if (stored) {
        const orders: Order[] = JSON.parse(stored);
        if (orders.length > 0) {
          setActiveOrder(orders[0]); // el más reciente → tarjeta destacada
          // Integrar pedidos extra al grid sin duplicar IDs estáticos
          const staticIds = new Set(maps.map((m) => m.id));
          const extra = orders.slice(1).filter((o) => !staticIds.has(o.id));
          setAllMaps([...extra, ...maps]);
        }
      }
    } catch {
      // localStorage no disponible → usa datos estáticos sin romper la UI
    }
  }, []);

  const filtered = allMaps.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ripple {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>

      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>

        {/* Top bar */}
        <header style={{ background: "white", borderBottom: "1px solid #f1f5f9", padding: "0 28px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, position: "sticky", top: 0, zIndex: 10 }}>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.3px" }}>Dashboard</h1>
            <p style={{ fontSize: 12, color: "#94a3b8" }}>Miércoles, 7 de mayo de 2026</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "8px 12px", background: "#f8fafc" }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="#94a3b8" strokeWidth="1.3" /><path d="M10 10l2.5 2.5" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" /></svg>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar mapas..." style={{ border: "none", background: "transparent", fontSize: 13, color: "#0f172a", fontFamily: "inherit", width: 160, outline: "none" }} />
            </div>
            <Link href="/crear-mapa" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: "white", background: "#6366f1", padding: "9px 16px", borderRadius: 10, textDecoration: "none", boxShadow: "0 2px 8px rgba(99,102,241,0.3)", whiteSpace: "nowrap" }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1.5v10M1.5 6.5h10" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
              Nuevo mapa
            </Link>
          </div>
        </header>

        <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 28 }}>

          {/* ── Pedido activo (solo si existe en localStorage) ── */}
          {activeOrder && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <h2 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Pedido activo</h2>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#6366f1", background: "#ede9fe", padding: "2px 9px", borderRadius: 99 }}>En curso</span>
              </div>
              <ActiveOrderCard order={activeOrder} />
            </div>
          )}

          {/* ── Stats ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {stats.map((s, i) => (
              <div key={i} style={{ background: "white", border: "1px solid #f1f5f9", borderRadius: 16, padding: "20px 22px", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#64748b" }}>{s.label}</span>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                  </div>
                </div>
                <p style={{ fontSize: 28, fontWeight: 800, color: "#0f172a", letterSpacing: "-1px", lineHeight: 1 }}>{s.value}</p>
                <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>{s.sub}</p>
              </div>
            ))}
          </div>

          {/* ── Maps grid ── */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>
                Mis mapas
                <span style={{ marginLeft: 8, fontSize: 12, fontWeight: 600, color: "#94a3b8", background: "#f1f5f9", padding: "2px 8px", borderRadius: 20 }}>
                  {filtered.length}
                </span>
              </h2>
              <a href="#" style={{ fontSize: 13, color: "#6366f1", fontWeight: 600, textDecoration: "none" }}>Ver todos →</a>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 24px", color: "#94a3b8", background: "white", borderRadius: 16, border: "1px solid #f1f5f9" }}>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" style={{ margin: "0 auto 12px" }}>
                  <circle cx="20" cy="20" r="18" stroke="#e2e8f0" strokeWidth="2" />
                  <path d="M14 20h12M20 14v12" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p style={{ fontSize: 14, fontWeight: 600 }}>No se encontraron mapas</p>
                <p style={{ fontSize: 12, marginTop: 4 }}>Intenta con otro término de búsqueda</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                {filtered.map((map) => {
                  const s = statusStyle[map.status] ?? statusStyle["Borrador"];
                  return (
                    <div key={map.id} style={{ background: "white", border: "1px solid #f1f5f9", borderRadius: 18, overflow: "hidden", boxShadow: "0 1px 8px rgba(0,0,0,0.04)", transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 32px -8px rgba(99,102,241,0.16)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 8px rgba(0,0,0,0.04)"; }}>
                      {/* Visual header */}
                      <div style={{ height: 120, background: `linear-gradient(135deg,${map.color}18,${map.color}35)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid #f1f5f9" }}>
                        <svg width="72" height="60" viewBox="0 0 72 60" fill="none" opacity="0.85">
                          <polygon points="22,32 36,24 50,32 36,40" fill={map.color} />
                          <polygon points="22,32 22,46 36,54 36,40" fill={map.color} fillOpacity="0.6" />
                          <polygon points="50,32 50,46 36,54 36,40" fill={map.color} fillOpacity="0.8" />
                          <polygon points="8,26 20,19 32,26 20,33"  fill={map.color} fillOpacity="0.5" />
                          <polygon points="8,26 8,37 20,44 20,33"   fill={map.color} fillOpacity="0.3" />
                          <polygon points="32,26 32,37 20,44 20,33" fill={map.color} fillOpacity="0.4" />
                        </svg>
                        <div style={{ position: "absolute", top: 10, right: 10, background: "white", borderRadius: 8, padding: "3px 8px", fontSize: 11, fontWeight: 700, color: map.color, border: `1px solid ${map.color}30` }}>
                          {map.blocks} bloques
                        </div>
                      </div>
                      {/* Body */}
                      <div style={{ padding: "16px 18px" }}>
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}>{map.name}</h3>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, background: s.bg, color: s.color, padding: "2px 8px", borderRadius: 6, whiteSpace: "nowrap", flexShrink: 0 }}>
                            <span style={{ width: 5, height: 5, borderRadius: "50%", background: s.dot }} />
                            {map.status}
                          </span>
                        </div>
                        <p style={{ fontSize: 12, color: "#94a3b8", marginBottom: 14, display: "flex", alignItems: "center", gap: 4 }}>
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1A3.5 3.5 0 0 1 9 4.5c0 2.5-3.5 5.5-3.5 5.5S2 7 2 4.5A3.5 3.5 0 0 1 5.5 1Z" stroke="#94a3b8" strokeWidth="1" /><circle cx="5.5" cy="4.5" r="1" fill="#94a3b8" /></svg>
                          {map.location}
                        </p>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <span style={{ fontSize: 11, color: "#cbd5e1" }}>{map.updated}</span>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 7, padding: "5px 10px", fontSize: 12, fontWeight: 600, color: "#64748b", cursor: "pointer", fontFamily: "inherit" }}>Editar</button>
                            <Link href="/preview" style={{ background: map.color, borderRadius: 7, padding: "5px 10px", fontSize: 12, fontWeight: 600, color: "white", cursor: "pointer", fontFamily: "inherit", textDecoration: "none" }}>Ver</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}