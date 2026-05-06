"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ConfirmacionPage() {
  const router = useRouter();

  useEffect(() => {
    // Obtener datos guardados
    const image = localStorage.getItem("mapImage");
    const config = JSON.parse(localStorage.getItem("mapConfig") || "{}");

    // Crear nuevo pedido
    const newOrder = {
      id: Date.now(),
      name: "Mapa personalizado",
      location: "Generado por usuario",
      status: "En producción",
      updated: "Ahora",
      color: "#6366f1",
      blocks: Math.floor(Math.random() * 20) + 5,

    };

    // Obtener pedidos existentes
    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    // Guardar nuevo pedido
    localStorage.setItem("orders", JSON.stringify([newOrder, ...existingOrders]));
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8FAFC",
        fontFamily: "'DM Sans', system-ui, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&display=swap');
      `}</style>

      <div
        style={{
          background: "white",
          borderRadius: 24,
          padding: "40px 36px",
          textAlign: "center",
          maxWidth: 420,
          width: "100%",
          border: "1px solid #e2e8f0",
          boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
        }}
      >
        {/* Icono */}
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            background: "#dcfce7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="#16a34a"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Texto */}
        <h1
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: "#0f172a",
            marginBottom: 10,
          }}
        >
          ¡Solicitud enviada!
        </h1>

        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>
          Tu mapa táctil fue enviado a producción 3D.
          <br />
          Te notificaremos cuando esté listo.
        </p>

        {/* Botón */}
        <button
          onClick={() => router.push("/dashboard")}
          style={{
            width: "100%",
            background: "#6366f1",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: 12,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 6px 16px rgba(99,102,241,0.35)",
          }}
        >
          Ver estado del pedido →
        </button>
      </div>
    </div>
  );
}