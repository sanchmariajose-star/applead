import Sidebar from "@/components/Sidebar";

const rubros = ["Construcción / remodelación", "Estética", "Inmobiliaria", "Cursos / educación", "Servicios profesionales", "Agencias"];

export default function Configuracion() {
  return (
    <div className="flex min-h-screen">
      <Sidebar active="/configuracion" />
      <main className="flex-1 px-10 py-8 max-w-2xl">
        <header className="mb-6">
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700 }}>
            Configuración del workspace
          </h1>
        </header>

        <section
          className="rounded-[20px] p-5 mb-6"
          style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
        >
          <h2 className="text-sm font-semibold mb-3">Rubro y plantilla</h2>
          <div className="flex flex-wrap gap-2">
            {rubros.map((r) => (
              <span
                key={r}
                className="rounded-full px-3 py-1.5 text-xs"
                style={{ backgroundColor: "var(--color-accent-soft)", color: "var(--color-text)" }}
              >
                {r}
              </span>
            ))}
          </div>
        </section>

        <section
          className="rounded-[20px] p-5"
          style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
        >
          <h2 className="text-sm font-semibold mb-2">Plan actual</h2>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            Trial — 14 días restantes · hasta 30 leads
          </p>
        </section>
      </main>
    </div>
  );
}
