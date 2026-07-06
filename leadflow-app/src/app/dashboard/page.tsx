"use client";

import Sidebar from "@/components/Sidebar";
import { useStore } from "@/lib/store";

function Metric({ label, value, color }: { label: string; value: string | number; color?: string }) {
  return (
    <div
      className="rounded-[20px] p-5"
      style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
    >
      <p className="text-3xl" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700, color: color || "var(--color-text)" }}>
        {value}
      </p>
      <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
        {label}
      </p>
    </div>
  );
}

export default function Dashboard() {
  const { leads } = useStore();
  const total = leads.length;
  const contactados = leads.filter((l) => l.etapa !== "nuevo").length;
  const ganados = leads.filter((l) => l.etapa === "ganado").length;
  const perdidos = leads.filter((l) => l.etapa === "perdido").length;
  const sinSeguimiento = leads.filter((l) => l.diasSinRespuesta >= 5).length;
  const conversion = total ? Math.round((ganados / total) * 100) : 0;

  return (
    <div className="flex min-h-screen">
      <Sidebar active="/dashboard" />
      <main className="flex-1 px-10 py-8 max-w-4xl">
        <header className="mb-8">
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700 }}>
            Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
            Vista de control — últimos 30 días
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <Metric label="Leads recibidos" value={total} />
          <Metric label="Contactados" value={contactados} />
          <Metric label="Sin seguimiento" value={sinSeguimiento} color="var(--color-warm-action)" />
          <Metric label="Ganados" value={ganados} color="var(--color-success)" />
          <Metric label="Perdidos" value={perdidos} color="var(--color-danger)" />
          <Metric label="Tasa de conversión" value={`${conversion}%`} color="var(--color-primary)" />
        </div>

        <section
          className="rounded-[20px] p-6"
          style={{ backgroundColor: "var(--color-accent-soft)" }}
        >
          <h2 className="text-sm font-semibold mb-2">Reporte semanal automático</h2>
          <p className="text-sm" style={{ color: "var(--color-text)" }}>
            Esta semana entraron {total} leads. Se contactó al {Math.round((contactados / total) * 100)}%.
            Hay {sinSeguimiento} leads sin seguimiento y {ganados} oportunidades ganadas.
          </p>
        </section>
      </main>
    </div>
  );
}
