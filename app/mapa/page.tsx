"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── TIPOS ────────────────────────────────────────────────────────────────────
type FormData = {
  file: File | null;
  elementos: string[];
  relieve: string;
  braille: string;
  detalle: string;
};

const ELEMENTOS = [
  { id: "rutas",      label: "Rutas accesibles", icon: "M3 12h18M3 6l9-3 9 3M3 18l9 3 9-3" },
  { id: "banos",      label: "Baños",             icon: "M12 2a4 4 0 0 1 4 4v1h1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1V6a4 4 0 0 1 4-4Z" },
  { id: "salidas",    label: "Salidas",            icon: "M17 8l4 4m0 0l-4 4m4-4H3" },
  { id: "ascensores", label: "Ascensores",         icon: "M12 19V5M5 12l7-7 7 7" },
];

const STEPS = ["Subir plano", "Elementos", "Configuración"];

// ─── STEP INDICATOR ───────────────────────────────────────────────────────────
function StepIndicator({ current }: { current: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 40 }}>
      {STEPS.map((label, i) => {
        const done    = i < current;
        const active  = i === current;
        const isLast  = i === STEPS.length - 1;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            {/* Circle */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: done ? "#6366f1" : active ? "#6366f1" : "white",
                border: `2px solid ${done || active ? "#6366f1" : "#e2e8f0"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.3s ease",
                boxShadow: active ? "0 0 0 4px rgba(99,102,241,0.15)" : "none",
              }}>
                {done ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3 3 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <span style={{ fontSize: 13, fontWeight: 700, color: active ? "white" : "#94a3b8" }}>{i + 1}</span>
                )}
              </div>
              <span style={{ fontSize: 11, fontWeight: active ? 700 : 500, color: active ? "#6366f1" : done ? "#475569" : "#94a3b8", whiteSpace: "nowrap" }}>
                {label}
              </span>
            </div>
            {/* Connector */}
            {!isLast && (
              <div style={{ width: 64, height: 2, background: done ? "#6366f1" : "#e2e8f0", margin: "0 4px", marginBottom: 22, transition: "background 0.3s ease" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── PASO 1: SUBIR PLANO ──────────────────────────────────────────────────────
function Step1({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    setData({ ...data, file });
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const removeFile = () => setData({ ...data, file: null });

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginBottom: 6, letterSpacing: "-0.3px" }}>
        Sube tu plano
      </h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24 }}>
        Acepta imágenes (PNG, JPG) o archivos PDF. Máximo 20 MB.
      </p>

      {!data.file ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          style={{
            border: `2px dashed ${dragging ? "#6366f1" : "#cbd5e1"}`,
            borderRadius: 20,
            padding: "56px 32px",
            textAlign: "center",
            cursor: "pointer",
            background: dragging ? "rgba(99,102,241,0.04)" : "#f8fafc",
            transition: "all 0.2s ease",
          }}
        >
          {/* Upload icon */}
          <div style={{ width: 56, height: 56, borderRadius: 16, background: dragging ? "#ede9fe" : "white", border: "1.5px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", transition: "all 0.2s" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 16V8M12 8l-3 3M12 8l3 3" stroke={dragging ? "#6366f1" : "#94a3b8"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" stroke={dragging ? "#6366f1" : "#94a3b8"} strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>

          <p style={{ fontSize: 15, fontWeight: 700, color: dragging ? "#6366f1" : "#374151", marginBottom: 6 }}>
            {dragging ? "Suelta el archivo aquí" : "Arrastra tu plano aquí"}
          </p>
          <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 20 }}>o haz clic para seleccionar un archivo</p>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            {["PNG", "JPG", "PDF"].map((t) => (
              <span key={t} style={{ fontSize: 11, fontWeight: 700, color: "#6366f1", background: "#ede9fe", padding: "3px 10px", borderRadius: 6 }}>{t}</span>
            ))}
          </div>

          <input ref={inputRef} type="file" accept="image/*,.pdf" onChange={onInputChange} style={{ display: "none" }} />
        </div>
      ) : (
        /* File preview */
        <div style={{ border: "1.5px solid #e0e7ff", borderRadius: 20, padding: "20px 24px", background: "#f5f3ff", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M11 2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-6-5Z" stroke="#6366f1" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M11 2v5h5" stroke="#6366f1" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#3730a3", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{data.file.name}</p>
            <p style={{ fontSize: 12, color: "#6366f1", marginTop: 2 }}>
              {(data.file.size / 1024 / 1024).toFixed(2)} MB · Listo para procesar
            </p>
          </div>
          <button onClick={removeFile} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 4, borderRadius: 8, display: "flex" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#ef4444")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

// ─── PASO 2: ELEMENTOS ────────────────────────────────────────────────────────
function Step2({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  const toggle = (id: string) => {
    const next = data.elementos.includes(id)
      ? data.elementos.filter((e) => e !== id)
      : [...data.elementos, id];
    setData({ ...data, elementos: next });
  };

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginBottom: 6, letterSpacing: "-0.3px" }}>
        Selecciona los elementos
      </h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>
        Elige qué información incluir en tu mapa táctil.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {ELEMENTOS.map((el) => {
          const checked = data.elementos.includes(el.id);
          return (
            <div
              key={el.id}
              onClick={() => toggle(el.id)}
              style={{
                border: `2px solid ${checked ? "#6366f1" : "#e2e8f0"}`,
                borderRadius: 16,
                padding: "18px 20px",
                cursor: "pointer",
                background: checked ? "#f5f3ff" : "white",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: 14,
                userSelect: "none",
              }}
              onMouseEnter={(e) => { if (!checked) (e.currentTarget).style.borderColor = "#a5b4fc"; }}
              onMouseLeave={(e) => { if (!checked) (e.currentTarget).style.borderColor = "#e2e8f0"; }}
            >
              {/* Checkbox */}
              <div style={{
                width: 22, height: 22, borderRadius: 7,
                border: `2px solid ${checked ? "#6366f1" : "#cbd5e1"}`,
                background: checked ? "#6366f1" : "white",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, transition: "all 0.2s",
              }}>
                {checked && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              {/* Icon */}
              <div style={{ width: 36, height: 36, borderRadius: 10, background: checked ? "#ede9fe" : "#f8fafc", border: `1px solid ${checked ? "#c4b5fd" : "#e2e8f0"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d={el.icon} stroke={checked ? "#6366f1" : "#94a3b8"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{ fontSize: 14, fontWeight: checked ? 700 : 500, color: checked ? "#3730a3" : "#374151" }}>
                {el.label}
              </span>
            </div>
          );
        })}
      </div>

      {data.elementos.length > 0 && (
        <p style={{ fontSize: 12, color: "#6366f1", fontWeight: 600, marginTop: 16, textAlign: "center" }}>
          ✓ {data.elementos.length} elemento{data.elementos.length > 1 ? "s" : ""} seleccionado{data.elementos.length > 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}

// ─── PASO 3: CONFIGURACIÓN ────────────────────────────────────────────────────
function Step3({ data, setData }: { data: FormData; setData: (d: FormData) => void }) {
  type SelectFieldProps = {
    label: string;
    sublabel: string;
    icon: string;
    field: keyof Pick<FormData, "relieve" | "braille" | "detalle">;
    options: { value: string; label: string; desc: string }[];
  };

  const fields: SelectFieldProps[] = [
    {
      label: "Nivel de relieve",
      sublabel: "Altura de las texturas 3D impresas",
      icon: "M3 17l4-8 4 4 4-6 4 10",
      field: "relieve",
      options: [
        { value: "",      label: "Selecciona una opción", desc: "" },
        { value: "alto",  label: "Alto",  desc: "Mayor contraste táctil" },
        { value: "medio", label: "Medio", desc: "Balance entre detalle y durabilidad" },
        { value: "bajo",  label: "Bajo",  desc: "Suave y sutil" },
      ],
    },
    {
      label: "Incluir Braille",
      sublabel: "Añade etiquetas en sistema Braille",
      icon: "M7 8h.01M11 8h.01M15 8h.01M7 12h.01M11 12h.01M15 12h.01",
      field: "braille",
      options: [
        { value: "",   label: "Selecciona una opción", desc: "" },
        { value: "si", label: "Sí", desc: "Incluir etiquetas Braille" },
        { value: "no", label: "No", desc: "Sin etiquetas Braille" },
      ],
    },
    {
      label: "Nivel de detalle",
      sublabel: "Cantidad de información representada",
      icon: "M4 6h16M4 10h16M4 14h10M4 18h6",
      field: "detalle",
      options: [
        { value: "",          label: "Selecciona una opción", desc: "" },
        { value: "basico",    label: "Básico",     desc: "Solo elementos esenciales" },
        { value: "intermedio",label: "Intermedio", desc: "Balance entre claridad y riqueza" },
        { value: "avanzado",  label: "Avanzado",   desc: "Máximo nivel de información" },
      ],
    },
  ];

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginBottom: 6, letterSpacing: "-0.3px" }}>
        Configuración del mapa
      </h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>
        Ajusta las opciones de impresión y representación táctil.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {fields.map((f) => (
          <div key={f.field} style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 16, padding: "18px 20px", transition: "border-color 0.2s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "white", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d={f.icon} stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>{f.label}</p>
                <p style={{ fontSize: 12, color: "#94a3b8" }}>{f.sublabel}</p>
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <select
                value={data[f.field]}
                onChange={(e) => setData({ ...data, [f.field]: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 40px 10px 14px",
                  borderRadius: 10,
                  border: `1.5px solid ${data[f.field] ? "#6366f1" : "#e2e8f0"}`,
                  background: "white",
                  fontSize: 14,
                  fontWeight: data[f.field] ? 600 : 400,
                  color: data[f.field] ? "#3730a3" : "#94a3b8",
                  fontFamily: "inherit",
                  appearance: "none",
                  cursor: "pointer",
                  outline: "none",
                  transition: "border-color 0.2s",
                }}
              >
                {f.options.map((o) => (
                  <option key={o.value} value={o.value} disabled={o.value === ""}>
                    {o.label}{o.desc ? ` — ${o.desc}` : ""}
                  </option>
                ))}
              </select>
              {/* Arrow */}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                <path d="M3 5l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function CrearMapaPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>({
    file: null,
    elementos: [],
    relieve: "",
    braille: "",
    detalle: "",
  });

  // Validación por paso
  const canNext = () => {
    if (step === 0) return data.file !== null;
    if (step === 1) return data.elementos.length > 0;
    if (step === 2) return data.relieve !== "" && data.braille !== "" && data.detalle !== "";
    return false;
  };

  const handleGenerate = () => {
  if (data.file) {
    const reader = new FileReader();

    reader.onloadend = () => {
      // Guardamos SOLO para preview
      sessionStorage.setItem("previewImage", reader.result as string);
      sessionStorage.setItem("mapConfig", JSON.stringify({
        elementos: data.elementos,
        relieve: data.relieve,
        braille: data.braille,
        detalle: data.detalle,
      }));

      router.push("/procesando");
    };

    reader.readAsDataURL(data.file);
  }
};

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      {/* Top nav */}
      <header style={{ background: "white", borderBottom: "1px solid #f1f5f9", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <div style={{ width: 30, height: 30, borderRadius: 9, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="6" fill="white" fillOpacity="0.25" />
              <circle cx="9" cy="9" r="2.5" fill="white" />
            </svg>
          </div>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>HaptiMap</span>
        </Link>
        <Link href="/dashboard" style={{ fontSize: 13, color: "#64748b", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
          ← Volver al dashboard
        </Link>
      </header>

      {/* Content */}
      <main style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "48px 24px" }}>
        <div style={{ width: "100%", maxWidth: 580 }}>

          {/* Title */}
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #e0e7ff", color: "#6366f1", fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 999, marginBottom: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
              ✦ Nuevo mapa táctil
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px" }}>Crear mapa</h1>
            <p style={{ fontSize: 14, color: "#64748b", marginTop: 6 }}>Completa los pasos para generar tu mapa táctil 3D</p>
          </div>

          {/* Step indicator */}
          <StepIndicator current={step} />

          {/* Card */}
          <div style={{ background: "white", borderRadius: 24, border: "1px solid #e2e8f0", boxShadow: "0 8px 40px rgba(0,0,0,0.07)", padding: "36px 36px 28px" }}>

            {/* Step content */}
            <div style={{ minHeight: 280 }}>
              {step === 0 && <Step1 data={data} setData={setData} />}
              {step === 1 && <Step2 data={data} setData={setData} />}
              {step === 2 && <Step3 data={data} setData={setData} />}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "#f1f5f9", margin: "28px 0 24px" }} />

            {/* Navigation */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              {/* Atrás */}
              {step > 0 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600, color: "#64748b", background: "white", border: "1.5px solid #e2e8f0", padding: "10px 20px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit", transition: "border-color 0.15s, color 0.15s" }}
                  onMouseEnter={(e) => { (e.currentTarget).style.borderColor = "#6366f1"; (e.currentTarget).style.color = "#6366f1"; }}
                  onMouseLeave={(e) => { (e.currentTarget).style.borderColor = "#e2e8f0"; (e.currentTarget).style.color = "#64748b"; }}
                >
                  ← Atrás
                </button>
              ) : (
                <div />
              )}

              {/* Progress dots */}
              <div style={{ display: "flex", gap: 6 }}>
                {STEPS.map((_, i) => (
                  <div key={i} style={{ width: i === step ? 20 : 6, height: 6, borderRadius: 99, background: i === step ? "#6366f1" : i < step ? "#a5b4fc" : "#e2e8f0", transition: "all 0.3s ease" }} />
                ))}
              </div>

              {/* Siguiente / Generar */}
              {step < 2 ? (
                <button
                  onClick={() => { if (canNext()) setStep(step + 1); }}
                  disabled={!canNext()}
                  style={{
                    display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, color: "white",
                    background: canNext() ? "#6366f1" : "#e2e8f0",
                    border: "none", padding: "10px 22px", borderRadius: 12, cursor: canNext() ? "pointer" : "not-allowed",
                    fontFamily: "inherit", boxShadow: canNext() ? "0 4px 12px rgba(99,102,241,0.3)" : "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { if (canNext()) { (e.currentTarget).style.transform = "translateY(-1px)"; (e.currentTarget).style.boxShadow = "0 6px 16px rgba(99,102,241,0.4)"; } }}
                  onMouseLeave={(e) => { (e.currentTarget).style.transform = "translateY(0)"; (e.currentTarget).style.boxShadow = canNext() ? "0 4px 12px rgba(99,102,241,0.3)" : "none"; }}
                >
                  Siguiente →
                </button>
              ) : (
                <button
                  onClick={() => { if (canNext()) handleGenerate(); }}
                  disabled={!canNext()}
                  style={{
                    display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, color: "white",
                    background: canNext() ? "#6366f1" : "#e2e8f0",
                    border: "none", padding: "10px 24px", borderRadius: 12, cursor: canNext() ? "pointer" : "not-allowed",
                    fontFamily: "inherit", boxShadow: canNext() ? "0 4px 14px rgba(99,102,241,0.35)" : "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { if (canNext()) { (e.currentTarget).style.transform = "translateY(-1px)"; (e.currentTarget).style.boxShadow = "0 8px 20px rgba(99,102,241,0.45)"; } }}
                  onMouseLeave={(e) => { (e.currentTarget).style.transform = "translateY(0)"; (e.currentTarget).style.boxShadow = canNext() ? "0 4px 14px rgba(99,102,241,0.35)" : "none"; }}
                >
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M2 7.5h11M9 3.5l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Generar mapa
                </button>
              )}
            </div>

            {/* Validation hint */}
            {!canNext() && (
              <p style={{ textAlign: "center", fontSize: 12, color: "#94a3b8", marginTop: 14 }}>
                {step === 0 && "Sube un archivo para continuar"}
                {step === 1 && "Selecciona al menos un elemento"}
                {step === 2 && "Completa todas las opciones de configuración"}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}