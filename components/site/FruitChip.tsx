import { cn } from "@/lib/utils"

type FruitChipProps = {
  label: string
  className?: string
}

export function FruitChip({ label, className }: FruitChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-white/70" />
      {label}
    </span>
  )
}
