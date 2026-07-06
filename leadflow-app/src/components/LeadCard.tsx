"use client";

import { useState } from "react";
import { Lead } from "@/lib/types";
import { useStore } from "@/lib/store";
import StageBadge from "./StageBadge";
import Button from "./Button";
import { Copy, Check, PhoneCall, CalendarPlus, XCircle, Flame } from "lucide-react";

const temperatureIcon: Record<string, string> = {
  caliente: "var(--color-warm-action)",
  interes: "var(--color-accent-strong)",
  nuevo: "var(--color-highlight)",
  riesgo: "var(--color-danger)",
  perdido_probable: "var(--color-text-muted)",
};

export default function LeadCard({ lead }: { lead: Lead }) {
  const { markContacted, setLeadStage, addTarea } = useStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(lead.contexto);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleAgendarTarea = () => {
    const descripcion = window.prompt("¿Qué tarea querés agendar?", "Hacer seguimiento");
    if (descripcion) addTarea(lead.id, lead.nombre, descripcion, "Mañana");
  };

  return (
    <div
      className="rounded-[20px] p-5 flex flex-col gap-3"
      style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 600 }}>
              {lead.nombre}
            </h3>
            <Flame size={14} style={{ color: temperatureIcon[lead.temperatura] }} />
          </div>
          <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
            {lead.localidad} · {lead.origen} · {lead.responsable}
          </p>
        </div>
        <StageBadge stage={lead.etapa} />
      </div>

      <div
        className="rounded-2xl px-3.5 py-2.5 text-sm"
        style={{ backgroundColor: "var(--color-accent-soft)", color: "var(--color-text)" }}
      >
        {lead.contexto}
      </div>

      <div className="flex flex-wrap gap-2 mt-1">
        <Button variant="primary" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copiado" : "Copiar mensaje"}
        </Button>
        <Button variant="ghost" onClick={() => markContacted(lead.id)}>
          <PhoneCall size={14} /> Marcar llamado
        </Button>
        <Button variant="ghost" onClick={handleAgendarTarea}>
          <CalendarPlus size={14} /> Agendar tarea
        </Button>
        <Button variant="ghost" onClick={() => setLeadStage(lead.id, "perdido")}>
          <XCircle size={14} /> Mover a perdido
        </Button>
      </div>
    </div>
  );
}
