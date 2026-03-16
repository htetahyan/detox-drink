import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FadeIn } from "@/components/motion/FadeIn"
import { Container } from "@/components/site/Container"

const faqs = [
  {
    q: "Is this a medical detox?",
    a: "No. This is a simple hydration + nutrition routine. If you have medical conditions, check with your clinician.",
  },
  {
    q: "Do I need a juicer?",
    a: "No. Everything here is blender-friendly. You can strain for a lighter texture if you want.",
  },
  {
    q: "Will payment be added later?",
    a: "Yes—this version focuses on creating the plans and the UI. Payment can be integrated later.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="py-12 md:py-16">
      <Container>
        <FadeIn>
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-muted-foreground">FAQ</p>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Quick answers
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Keep it simple. Follow the daily rhythm. Adjust ingredients to your
              taste.
            </p>
          </div>
        </FadeIn>

        <div className="mt-8 max-w-3xl">
          <Accordion type="single" collapsible>
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  )
}
