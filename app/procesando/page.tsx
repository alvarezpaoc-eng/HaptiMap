"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const STEPS_PROC = [
  { label: "Analizando plano...",          duration: 1400 },
  { label: "Detectando elementos táctiles...", duration: 1600 },
  { label: "Generando estructura 3D...",   duration: 1800 },
  { label: "Optimizando para impresión...", duration: 1200 },
  { label: "¡Mapa listo!",                duration: 0    },
];

export default function ProcesandoPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const done = currentStep >= STEPS_PROC.length - 1;

  useEffect(() => {
    if (done) return;
    const duration = STEPS_PROC[currentStep].duration;
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const stepProgress = Math.min(elapsed / duration, 1);
      const totalProgress = ((currentStep + stepProgress) / (STEPS_PROC.length - 1)) * 100;
      setProgress(totalProgress);
      if (elapsed >= duration) {
        clearInterval(interval);
        setCurrentStep((s) => s + 1);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [currentStep, done]);

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', system-ui, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(0.97); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { 0% { transform: scale(0.5); opacity: 0; } 70% { transform: scale(1.1); } 100% { transform: scale(1); opacity: 1; } }
      `}</style>

      {/* Logo */}
      <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", marginBottom: 48 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="6" fill="white" fillOpacity="0.25" />
            <circle cx="9" cy="9" r="2.5" fill="white" />
          </svg>
        </div>
        <span style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>HaptiMap</span>
      </Link>

      <div style={{ width: "100%", maxWidth: 480, background: "white", borderRadius: 24, border: "1px solid #e2e8f0", boxShadow: "0 8px 40px rgba(0,0,0,0.07)", padding: "44px 40px", textAlign: "center" }}>

        {/* Icon */}
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: done ? "#dcfce7" : "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", animation: done ? "popIn 0.5s ease" : "pulse 2s infinite" }}>
          {done ? (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M6 16l7 7L26 9" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ animation: "spin 1.2s linear infinite" }}>
              <circle cx="16" cy="16" r="12" stroke="#e0e7ff" strokeWidth="3" />
              <path d="M16 4a12 12 0 0 1 12 12" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          )}
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px", marginBottom: 8 }}>
          {done ? "¡Tu mapa está listo!" : "Generando tu mapa..."}
        </h1>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 32, lineHeight: 1.6 }}>
          {done
            ? "El mapa táctil fue generado exitosamente y está disponible en tu dashboard."
            : "Estamos procesando tu plano y configurando los elementos táctiles."}
        </p>

        {/* Progress bar */}
        {!done && (
          <div style={{ marginBottom: 28 }}>
            <div style={{ background: "#f1f5f9", borderRadius: 99, height: 8, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ height: "100%", background: "linear-gradient(90deg, #6366f1, #818cf8)", borderRadius: 99, width: `${progress}%`, transition: "width 0.08s linear" }} />
            </div>
            <p style={{ fontSize: 12, color: "#94a3b8" }}>{Math.round(progress)}% completado</p>
          </div>
        )}

        {/* Steps list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32, textAlign: "left" }}>
          {STEPS_PROC.slice(0, -1).map((s, i) => {
            const isDone = i < currentStep;
            const isActive = i === currentStep && !done;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, animation: isActive ? "fadeIn 0.3s ease" : "none" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: isDone ? "#dcfce7" : isActive ? "#ede9fe" : "#f8fafc", border: `1.5px solid ${isDone ? "#86efac" : isActive ? "#a5b4fc" : "#e2e8f0"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {isDone ? (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 3" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  ) : isActive ? (
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1", animation: "pulse 1s infinite" }} />
                  ) : (
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#cbd5e1" }} />
                  )}
                </div>
                <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 400, color: isDone ? "#16a34a" : isActive ? "#6366f1" : "#94a3b8" }}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        {done ? (
          <Link href="/preview" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 700, color: "white", background: "#6366f1", padding: "12px 28px", borderRadius: 12, textDecoration: "none", boxShadow: "0 4px 14px rgba(99,102,241,0.35)" }}>
            Vista previa →
          </Link>
        ) : (
          <p style={{ fontSize: 12, color: "#cbd5e1" }}>Por favor espera, esto tomará unos segundos...</p>
        )}
      </div>
    </div>
  );
}