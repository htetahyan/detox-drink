export * from "./types"

export { threeDayPlan } from "./data/threeDay"
export { sevenDayPlan } from "./data/sevenDay"

import { threeDayPlan } from "./data/threeDay"
import { sevenDayPlan } from "./data/sevenDay"

export const detoxPlans = [threeDayPlan, sevenDayPlan] as const

export function getDetoxPlan(slug: string) {
  return detoxPlans.find((p) => p.slug === slug)
}
