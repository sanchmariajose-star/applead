"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Button from "@/components/Button";
import { useStore } from "@/lib/store";
import { Lead } from "@/lib/types";
import { ClipboardPaste, CheckCircle2 } from "lucide-react";

function parseConversacion(texto: string): Lead {
  const telefonoMatch = texto.match(/\+?\d[\d\s\-]{7,}\d/);
  const primeraLinea = texto
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l.length > 0 && !/^\+?\d/.test(l));

  return {
    id: `l${Date.now()}`,
    nombre: primeraLinea?.slice(0, 40) || "Lead sin nombre",
    telefono: telefonoMatch?.[0].trim() || "Sin teléfono",
    localidad: "Sin especificar",
    origen: "WhatsApp",
    interes: "A definir",
    etapa: "nuevo",
    temperatura: "nuevo",
    diasSinRespuesta: 0,
    contexto: texto.slice(0, 160),
    responsable: "Sin asignar",
    ultimaActividad: "recién",
  };
}

export default function Importar() {
  const { addLead } = useStore();
  const [texto, setTexto] = useState("");
  const [creado, setCreado] = useState<Lead | null>(null);

  const handleAnalizar = () => {
    if (!texto.trim()) return;
    const lead = parseConversacion(texto);
    addLead(lead);
    setCreado(lead);
    setTexto("");
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar active="/importar" />
      <main className="flex-1 px-10 py-8 max-w-2xl">
        <header className="mb-6">
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700 }}>
            Importar conversación de WhatsApp
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
            Pegá el texto exportado del chat. Se va a detectar un teléfono y crear un lead nuevo en la etapa
            &quot;Nuevo&quot;.
          </p>
        </header>

        <div
          className="rounded-[20px] p-5"
          style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
        >
          <textarea
            className="w-full h-56 rounded-2xl p-4 text-sm resize-none outline-none"
            style={{ backgroundColor: "var(--color-background)", border: "1px solid var(--color-border)" }}
            placeholder="Pegá acá la conversación exportada de WhatsApp..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
          />
          <div className="mt-4">
            <Button variant="primary" onClick={handleAnalizar} disabled={!texto.trim()}>
              <ClipboardPaste size={14} /> Analizar conversación
            </Button>
          </div>
        </div>

        {creado && (
          <div
            className="mt-4 rounded-2xl p-4 flex items-center gap-2 text-sm"
            style={{ backgroundColor: "var(--color-accent-soft)", color: "var(--color-text)" }}
          >
            <CheckCircle2 size={16} style={{ color: "var(--color-success)" }} />
            Lead creado: <strong>{creado.nombre}</strong> ({creado.telefono}) — agregado a Pipeline en &quot;Nuevo&quot;.
          </div>
        )}
      </main>
    </div>
  );
}
