import Sidebar from "@/components/Sidebar";
import Button from "@/components/Button";
import { ClipboardPaste } from "lucide-react";

export default function Importar() {
  return (
    <div className="flex min-h-screen">
      <Sidebar active="/importar" />
      <main className="flex-1 px-10 py-8 max-w-2xl">
        <header className="mb-6">
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700 }}>
            Importar conversación de WhatsApp
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
            Pegá el texto exportado del chat. La IA va a detectar quién es quién, ordenar los mensajes y sugerir en qué etapa debería estar el lead.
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
          />
          <div className="mt-4">
            <Button variant="primary">
              <ClipboardPaste size={14} /> Analizar conversación
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
