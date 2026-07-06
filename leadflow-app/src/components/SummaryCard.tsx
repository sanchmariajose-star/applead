import { LucideIcon } from "lucide-react";

interface Props {
  label: string;
  count: number;
  icon: LucideIcon;
  bg: string;
  fg: string;
}

export default function SummaryCard({ label, count, icon: Icon, bg, fg }: Props) {
  return (
    <button
      className="flex-1 min-w-[180px] rounded-[20px] p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
      style={{ backgroundColor: bg }}
    >
      <Icon size={20} style={{ color: fg }} />
      <p className="text-3xl mt-3" style={{ fontFamily: "var(--font-general-sans)", fontWeight: 700, color: fg }}>
        {count}
      </p>
      <p className="text-sm mt-1" style={{ color: fg, opacity: 0.85 }}>
        {label}
      </p>
    </button>
  );
}
