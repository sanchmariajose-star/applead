import { stageColors, stageLabels } from "@/lib/mock-data";

export default function StageBadge({ stage }: { stage: string }) {
  const color = stageColors[stage];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ backgroundColor: `color-mix(in srgb, ${color.bg} 22%, transparent)`, color: color.bg }}
    >
      {stageLabels[stage]}
    </span>
  );
}
