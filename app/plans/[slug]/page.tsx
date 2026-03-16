import { notFound } from "next/navigation"

import { PlanPageClient } from "@/components/plans/PlanPageClient"
import { detoxPlans, getDetoxPlan } from "@/lib/plans"

export function generateStaticParams() {
  return detoxPlans.map((p) => ({ slug: p.slug }))
}

export default function PlanSlugPage({
  params,
}: {
  params: { slug: string }
}) {
  const plan = getDetoxPlan(params.slug)

  if (!plan) notFound()

  return <PlanPageClient plan={plan} />
}
