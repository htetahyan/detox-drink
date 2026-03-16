import { FadeIn } from "@/components/motion/FadeIn"
import { Container } from "@/components/site/Container"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const benefits = [
  {
    title: "Gentle on your routine",
    description:
      "Short rituals you can actually keep: hydration prompts + one signature blend.",
  },
  {
    title: "Fresh, not fussy",
    description:
      "Simple ingredients. Clean flavors. Easy swaps if you’re missing an item.",
  },
  {
    title: "Built for consistency",
    description:
      "Clear schedule blocks to help you stay on track without overthinking.",
  },
]

export function Benefits() {
  return (
    <section id="benefits" className="py-12 md:py-16">
      <Container>
        <FadeIn>
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-muted-foreground">Benefits</p>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              A detox site that stays simple
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              The goal is a clean plan you can follow—not a complicated protocol.
            </p>
          </div>
        </FadeIn>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {benefits.map((b, idx) => (
            <FadeIn key={b.title} delay={0.05 * idx}>
              <Card className="h-full border-border/70 bg-background/60">
                <CardHeader>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {b.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{b.description}</p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}
