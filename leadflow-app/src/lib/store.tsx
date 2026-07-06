"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Lead, Tarea, Stage } from "./types";
import { leads as initialLeads, tareas as initialTareas } from "./mock-data";

interface StoreValue {
  leads: Lead[];
  tareas: Tarea[];
  setLeadStage: (id: string, stage: Stage) => void;
  markContacted: (id: string) => void;
  addTarea: (leadId: string, leadNombre: string, descripcion: string, vence: string) => void;
  completeTarea: (id: string) => void;
  addLead: (lead: Lead) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

let nextId = 1000;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [tareas, setTareas] = useState<Tarea[]>(initialTareas);

  const setLeadStage = (id: string, stage: Stage) =>
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, etapa: stage } : l)));

  const markContacted = (id: string) =>
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              etapa: l.etapa === "nuevo" ? "contactado" : l.etapa,
              diasSinRespuesta: 0,
              ultimaActividad: "recién",
            }
          : l
      )
    );

  const addTarea = (leadId: string, leadNombre: string, descripcion: string, vence: string) =>
    setTareas((prev) => [...prev, { id: `t${nextId++}`, leadId, leadNombre, descripcion, vence, vencida: false }]);

  const completeTarea = (id: string) => setTareas((prev) => prev.filter((t) => t.id !== id));

  const addLead = (lead: Lead) => setLeads((prev) => [lead, ...prev]);

  return (
    <StoreContext.Provider
      value={{ leads, tareas, setLeadStage, markContacted, addTarea, completeTarea, addLead }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
