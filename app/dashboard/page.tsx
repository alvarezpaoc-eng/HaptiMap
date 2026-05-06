"use client";

import { useState } from "react";
import Link from "next/link";

// ─── DATA SIMULADA ─────────────────────────────────────────────────────────────
const maps = [
  { id: 1, name: "Museo Nacional de Arte", location: "Sala A – Planta baja", status: "Publicado", updated: "Hace 2 días", color: "#6366f1", blocks: 12 },
  { id: 2, name: "Hospital San Rafael", location: "Urgencias – Piso 1", status: "Borrador", updated: "Hace 5 días", color: "#8b5cf6", blocks: 8 },
  { id: 3, name: "Universidad Pública", location: "Biblioteca Central", status: "Publicado", updated: "Hace 1 semana", color: "#06b6d4", blocks: 20 },
  { id: 4, name: "Aeropuerto El Alto", location: "Terminal Internacional", status: "En revisión", updated: "Hace 3 días", color: "#f59e0b", blocks: 31 },
  { id: 5, name: "Centro Comercial Megacenter", location: "Planta 2 – Zona norte", status: "Borrador", updated: "Hoy", color: "#10b981", blocks: 6 },
  { id: 6, name: "Parque Histórico Central", location: "Sendero principal", status: "Publicado", updated: "Hace 2 semanas", color: "#ec4899", blocks: 14 },
];

const statusStyle: Record<string, { bg: string; color: string; dot: string }> = {
  "Publicado":   { bg: "#dcfce7", color: "#15803d", dot: "#4ade80" },
  "Borrador":    { bg: "#f1f5f9", color: "#64748b", dot: "#94a3b8" },
  "En revisión": { bg: "#fef9c3", color: "#92400e", dot: "#fbbf24" },
};

const navItems = [
  { label: "Dashboard",   icon: "M3 5h18M3 12h18M3 19h18", href: "/dashboard", active: true },
  { label: "Crear mapa",  icon: "M12 5v14M5 12h14",         href: "/mapa",     active: false },
  { label: "Mis pedidos", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", href: "#", active: false },
];

const stats = [
  { label: "Mapas totales",    value: "6",   sub: "+2 este mes",   color: "#6366f1", bg: "#ede9fe" },
  { label: "Publicados",       value: "3",   sub: "50% del total", color: "#10b981", bg: "#dcfce7" },
  { label: "Bloques creados",  value: "91",  sub: "promedio 15/mapa", color: "#f59e0b", bg: "#fef9c3" },
  { label: "Instituciones",    value: "4",   sub: "activas",       color: "#06b6d4", bg: "#cffafe" },
];

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: (v: boolean) => void }) {
  return (
    <aside
      style={{
        width: collapsed ? 64 : 220,
        minHeight: "100vh",
        background: "white",
        borderRight: "1px solid #f1f5f9",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.25s ease",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        alignSelf: "flex-start",
        overflow: "hidden",
      }}
    >
      {/* Logo */}
      <div style={{ padding: "20px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #f8fafc", minHeight: 64 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 3px 10px rgba(99,102,241,0.35)" }}>
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="6" fill="white" fillOpacity="0.25" />
            <circle cx="9" cy="9" r="2.5" fill="white" />
            <path d="M9 1v3M9 14v3M1 9h3M14 9h3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        {!collapsed && <span style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.3px", whiteSpace: "nowrap" }}>HaptiMap</span>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 4, borderRadius: 6, display: "flex", flexShrink: 0 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={collapsed ? "M6 4l4 4-4 4" : "M10 4l-4 4 4 4"} stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 10px",
              borderRadius: 10,
              textDecoration: "none",
              background: item.active ? "#ede9fe" : "transparent",
              color: item.active ? "#6366f1" : "#64748b",
              fontWeight: item.active ? 700 : 500,
              fontSize: 14,
              transition: "background 0.15s, color 0.15s",
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => { if (!item.active) { (e.currentTarget).style.background = "#f8fafc"; (e.currentTarget).style.color = "#1e293b"; } }}
            onMouseLeave={(e) => { if (!item.active) { (e.currentTarget).style.background = "transparent"; (e.currentTarget).style.color = "#64748b"; } }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <path d={item.icon} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {!collapsed && item.label}
          </Link>
        ))}
      </nav>

      {/* User */}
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

// ─── DASHBOARD PAGE ────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = maps.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main */}
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>

        {/* Top bar */}
        <header style={{ background: "white", borderBottom: "1px solid #f1f5f9", padding: "0 28px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, position: "sticky", top: 0, zIndex: 10 }}>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.3px" }}>Dashboard</h1>
            <p style={{ fontSize: 12, color: "#94a3b8" }}>Martes, 5 de mayo de 2026</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Search */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "8px 12px", background: "#f8fafc" }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="#94a3b8" strokeWidth="1.3" /><path d="M10 10l2.5 2.5" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" /></svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar mapas..."
                style={{ border: "none", background: "transparent", fontSize: 13, color: "#0f172a", fontFamily: "inherit", width: 160, outline: "none" }}
              />
            </div>
            {/* New map button */}
            <Link
              href="/mapa"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: "white", background: "#6366f1", padding: "9px 16px", borderRadius: 10, textDecoration: "none", boxShadow: "0 2px 8px rgba(99,102,241,0.3)", whiteSpace: "nowrap" }}
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1.5v10M1.5 6.5h10" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
              Nuevo mapa
            </Link>
          </div>
        </header>

        <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 28 }}>

          {/* Stats */}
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

          {/* Maps grid */}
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
                  const s = statusStyle[map.status];
                  return (
                    <div
                      key={map.id}
                      style={{ background: "white", border: "1px solid #f1f5f9", borderRadius: 18, overflow: "hidden", boxShadow: "0 1px 8px rgba(0,0,0,0.04)", transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
                      onMouseEnter={(e) => { (e.currentTarget).style.transform = "translateY(-3px)"; (e.currentTarget).style.boxShadow = "0 12px 32px -8px rgba(99,102,241,0.16)"; }}
                      onMouseLeave={(e) => { (e.currentTarget).style.transform = "translateY(0)"; (e.currentTarget).style.boxShadow = "0 1px 8px rgba(0,0,0,0.04)"; }}
                    >
                      {/* Card visual */}
                      <div style={{ height: 120, background: `linear-gradient(135deg, ${map.color}18, ${map.color}35)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid #f1f5f9" }}>
                        {/* Mini 3D map icon */}
                        <svg width="72" height="60" viewBox="0 0 72 60" fill="none" opacity="0.85">
                          <polygon points="22,32 36,24 50,32 36,40" fill={map.color} />
                          <polygon points="22,32 22,46 36,54 36,40" fill={map.color} fillOpacity="0.6" />
                          <polygon points="50,32 50,46 36,54 36,40" fill={map.color} fillOpacity="0.8" />
                          <polygon points="8,26 20,19 32,26 20,33" fill={map.color} fillOpacity="0.5" />
                          <polygon points="8,26 8,37 20,44 20,33" fill={map.color} fillOpacity="0.3" />
                          <polygon points="32,26 32,37 20,44 20,33" fill={map.color} fillOpacity="0.4" />
                        </svg>
                        {/* Block count badge */}
                        <div style={{ position: "absolute", top: 10, right: 10, background: "white", borderRadius: 8, padding: "3px 8px", fontSize: 11, fontWeight: 700, color: map.color, border: `1px solid ${map.color}30` }}>
                          {map.blocks} bloques
                        </div>
                      </div>

                      {/* Card body */}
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
                            <button style={{ background: map.color, border: "none", borderRadius: 7, padding: "5px 10px", fontSize: 12, fontWeight: 600, color: "white", cursor: "pointer", fontFamily: "inherit" }}>Ver</button>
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