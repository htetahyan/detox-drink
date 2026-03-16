import { cn } from "@/lib/utils"

type WaveProps = {
  className?: string
}

export function Wave({ className }: WaveProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 160"
      className={cn("h-20 w-full", className)}
      preserveAspectRatio="none"
    >
      <path
        d="M0,32L80,48C160,64,320,96,480,106.7C640,117,800,107,960,85.3C1120,64,1280,32,1360,16L1440,0L1440,160L1360,160C1280,160,1120,160,960,160C800,160,640,160,480,160C320,160,160,160,80,160L0,160Z"
        className="fill-background"
      />
    </svg>
  )
}
