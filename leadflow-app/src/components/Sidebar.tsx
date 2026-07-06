import Link from "next/link";
import { Sun, Kanban, ListChecks, BarChart3, Settings, MessageSquareText } from "lucide-react";

const items = [
  { href: "/", label: "Vista Hoy", icon: Sun },
  { href: "/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/tareas", label: "Tareas", icon: ListChecks },
  { href: "/importar", label: "Importar WhatsApp", icon: MessageSquareText },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/configuracion", label: "Configuración", icon: Settings },
];

export default function Sidebar({ active }: { active: string }) {
  return (
    <aside className="w-64 shrink-0 border-r border-[var(--color-border)] bg-[var(--color-background)] flex flex-col py-6 px-4 min-h-screen">
      <div className="px-2 mb-8">
        <span
          className="text-xl tracking-tight"
          style={{ fontFamily: "var(--font-general-sans)", fontWeight: 600, color: "var(--color-primary)" }}
        >
          LeadFlow
        </span>
      </div>
      <nav className="flex flex-col gap-1">
        {items.map(({ href, label, icon: Icon }) => {
          const isActive = active === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors"
              style={{
                backgroundColor: isActive ? "rgba(122,31,61,0.10)" : "transparent",
                color: isActive ? "var(--color-primary)" : "var(--color-text-muted)",
                fontWeight: isActive ? 600 : 500,
              }}
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto px-2 pt-6 border-t border-[var(--color-border)]">
        <div className="flex items-center gap-2 text-xs" style={{ color: "var(--color-text-muted)" }}>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold"
            style={{ backgroundColor: "var(--color-blush)", color: "var(--color-text)" }}
          >
            MR
          </div>
          <div className="flex flex-col leading-tight">
            <span style={{ color: "var(--color-text)", fontWeight: 600 }}>Estudio Ríos</span>
            <span>Plan Trial</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
