export type DetoxRecipe = {
  title: string
  ingredients: string[]
  steps: string[]
}

export type DetoxDay = {
  day: number
  focus: string
  schedule: {
    time: string
    label: string
    details: string
  }[]
  recipe: DetoxRecipe
}

export type DetoxPlan = {
  slug: "3-day" | "7-day"
  title: string
  badge: string
  summary: string
  highlights: string[]
  includes: string[]
  days: DetoxDay[]
}
