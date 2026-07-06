"use client";

import Sidebar from "@/components/Sidebar";
import Button from "@/components/Button";
import { useStore } from "@/lib/store";
import { CheckCircle2 } from "lucide-react";

export default function Tareas() {
  const { tareas, completeTarea } = useStore();
  const vencidas = tareas.filter((t) => t.vencida);
  const proximas = tareas.filter((t) => !t.vencida);

  return (
    <div className="flex min-h-screen">
      <Sidebar active="/tareas" />
      <main className="flex-1 px-10 py-8 max-w-3xl">
        <header className="mb-8">
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700 }}>
            Tareas
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
            {vencidas.length} vencidas, {proximas.length} próximas
          </p>
        </header>

        {vencidas.length > 0 && (
          <section className="mb-8">
            <h2 className="text-sm uppercase tracking-wide mb-3" style={{ color: "var(--color-danger)" }}>
              Vencidas
            </h2>
            <div className="flex flex-col gap-3">
              {vencidas.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl p-4 flex items-center justify-between"
                  style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
                >
                  <div>
                    <p className="text-sm font-medium">{t.descripcion}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                      {t.leadNombre} · vencía {t.vence}
                    </p>
                  </div>
                  <Button variant="ghost" onClick={() => completeTarea(t.id)}>
                    <CheckCircle2 size={14} /> Completar
                  </Button>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-sm uppercase tracking-wide mb-3" style={{ color: "var(--color-text-muted)" }}>
            Próximas
          </h2>
          <div className="flex flex-col gap-3">
            {proximas.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl p-4 flex items-center justify-between"
                style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
              >
                <div>
                  <p className="text-sm font-medium">{t.descripcion}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                    {t.leadNombre} · vence {t.vence}
                  </p>
                </div>
                <Button variant="ghost" onClick={() => completeTarea(t.id)}>
                  <CheckCircle2 size={14} /> Completar
                </Button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
