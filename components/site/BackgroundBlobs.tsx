import { cn } from "@/lib/utils"

type BackgroundBlobsProps = {
  className?: string
}

export function BackgroundBlobs({ className }: BackgroundBlobsProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="absolute -top-28 -left-28 size-[26rem] rounded-full bg-lime-200/55 blur-3xl" />
      <div className="absolute top-10 -right-28 size-[30rem] rounded-full bg-emerald-200/45 blur-3xl" />
      <div className="absolute -bottom-28 left-1/3 size-[34rem] rounded-full bg-yellow-100/55 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-white/55 to-transparent dark:from-black/35" />
    </div>
  )
}
