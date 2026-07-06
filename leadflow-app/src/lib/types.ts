export type Stage =
  | "nuevo"
  | "contactado"
  | "respondio"
  | "calificado"
  | "reunion"
  | "presupuesto"
  | "seguimiento"
  | "ganado"
  | "perdido"
  | "pausa";

export type Temperature = "caliente" | "interes" | "nuevo" | "riesgo" | "perdido_probable";

export interface Lead {
  id: string;
  nombre: string;
  telefono: string;
  localidad: string;
  origen: "Instagram" | "WhatsApp" | "Formulario web" | "Excel importado";
  interes: string;
  etapa: Stage;
  temperatura: Temperature;
  diasSinRespuesta: number;
  contexto: string;
  responsable: string;
  ultimaActividad: string;
}

export interface Tarea {
  id: string;
  leadId: string;
  leadNombre: string;
  descripcion: string;
  vence: string;
  vencida: boolean;
}
