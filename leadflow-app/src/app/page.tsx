"use client";

import Sidebar from "@/components/Sidebar";
import SummaryCard from "@/components/SummaryCard";
import LeadCard from "@/components/LeadCard";
import { useStore } from "@/lib/store";
import { UserPlus, MessageCircle, AlertTriangle, FileText } from "lucide-react";

export default function VistaHoy() {
  const { leads } = useStore();
  const nuevos = leads.filter((l) => l.etapa === "nuevo");
  const enConversacion = leads.filter((l) => ["contactado", "respondio"].includes(l.etapa));
  const enRiesgo = leads.filter((l) => l.temperatura === "riesgo" || l.diasSinRespuesta >= 5);
  const presupuestos = leads.filter((l) => l.etapa === "presupuesto");

  const totalAcciones = nuevos.length + enConversacion.length + enRiesgo.length + presupuestos.length;

  const prioridad = [...leads].sort((a, b) => b.diasSinRespuesta - a.diasSinRespuesta);

  return (
    <div className="flex min-h-screen">
      <Sidebar active="/" />
      <main className="flex-1 px-10 py-8 max-w-5xl">
        <header className="mb-8">
          <h1
            className="text-3xl"
            style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700 }}
          >
            Hoy tenés {totalAcciones} acciones comerciales
          </h1>
          <p className="mt-1.5 text-sm" style={{ color: "var(--color-text-muted)" }}>
            {nuevos.length} leads nuevos, {enRiesgo.length} en riesgo de perderse y {presupuestos.length}{" "}
            presupuestos para recuperar.
          </p>
        </header>

        <section className="flex flex-wrap gap-4 mb-10">
          <SummaryCard
            label="Nuevos sin contactar"
            count={nuevos.length}
            icon={UserPlus}
            bg="var(--color-highlight)"
            fg="var(--color-text)"
          />
          <SummaryCard
            label="En conversación"
            count={enConversacion.length}
            icon={MessageCircle}
            bg="var(--color-accent-soft)"
            fg="var(--color-text)"
          />
          <SummaryCard
            label="En riesgo"
            count={enRiesgo.length}
            icon={AlertTriangle}
            bg="var(--color-warm-action)"
            fg="#FFFDF8"
          />
          <SummaryCard
            label="Presupuestos para seguir"
            count={presupuestos.length}
            icon={FileText}
            bg="var(--color-primary)"
            fg="#FFFDF8"
          />
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-wide mb-4" style={{ color: "var(--color-text-muted)" }}>
            Prioridad de hoy
          </h2>
          <div className="flex flex-col gap-4">
            {prioridad.map((lead) => (
              <LeadCard key={lead.id} lead={lead} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
