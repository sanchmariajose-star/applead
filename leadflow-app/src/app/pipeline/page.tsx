"use client";

import Sidebar from "@/components/Sidebar";
import { useStore } from "@/lib/store";
import { stageLabels } from "@/lib/mock-data";
import { Flame } from "lucide-react";

const order = [
  "nuevo",
  "contactado",
  "respondio",
  "calificado",
  "reunion",
  "presupuesto",
  "seguimiento",
  "ganado",
  "perdido",
  "pausa",
];

export default function Pipeline() {
  const { leads } = useStore();
  return (
    <div className="flex min-h-screen">
      <Sidebar active="/pipeline" />
      <main className="flex-1 px-10 py-8 overflow-x-auto">
        <header className="mb-6">
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700 }}>
            Pipeline
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
            {leads.length} leads en seguimiento activo
          </p>
        </header>

        <div className="flex gap-4 pb-4" style={{ minWidth: "1400px" }}>
          {order.map((stage) => {
            const stageLeads = leads.filter((l) => l.etapa === stage);
            return (
              <div key={stage} className="w-[220px] shrink-0">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-xs font-semibold" style={{ color: "var(--color-text-muted)" }}>
                    {stageLabels[stage]}
                  </span>
                  <span
                    className="text-xs rounded-full w-5 h-5 flex items-center justify-center"
                    style={{ backgroundColor: "var(--color-border)", color: "var(--color-text)" }}
                  >
                    {stageLeads.length}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-2xl p-3.5"
                      style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
                    >
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-medium truncate">{lead.nombre}</p>
                        <Flame size={12} style={{ color: "var(--color-warm-action)" }} />
                      </div>
                      <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
                        {lead.diasSinRespuesta} días en la etapa
                      </p>
                    </div>
                  ))}
                  {stageLeads.length === 0 && (
                    <div
                      className="rounded-2xl p-3.5 text-xs text-center"
                      style={{ border: "1px dashed var(--color-border)", color: "var(--color-text-muted)" }}
                    >
                      Sin leads
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
