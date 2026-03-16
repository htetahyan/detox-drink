import type { DetoxRecipe, DetoxPlan } from "@/lib/plans/types"

export const sevenDayPlan: DetoxPlan = {
  slug: "7-day",
  title: "7-Day Deep Detox",
  badge: "Full Refresh",
  summary:
    "A fuller week to build momentum: consistent hydration, simple rituals, and satisfying blends.",
  highlights: [
    "More structure",
    "Daily ritual prompts",
    "Better digestion support",
    "Sustainable routines",
  ],
  includes: [
    "Daily hydration schedule",
    "1 signature detox recipe per day",
    "Lifestyle prompts (sleep, walking, stress)",
    "Plan recap + maintenance tips",
  ],
  days: Array.from({ length: 7 }, (_, idx) => {
    const day = idx + 1
    const focuses = [
      "Hydration",
      "Digestion",
      "Energy",
      "Skin glow",
      "Bloat support",
      "Balance",
      "Maintain",
    ]

    const recipes: DetoxRecipe[] = [
      {
        title: "Green Start",
        ingredients: [
          "1 cucumber",
          "1 pear",
          "mint",
          "1/2 lemon (juiced)",
          "250ml water",
        ],
        steps: ["Blend until smooth.", "Serve cold."],
      },
      {
        title: "Ginger Citrus",
        ingredients: [
          "1 orange (peeled)",
          "1/2 lemon (juiced)",
          "1 thumb ginger",
          "200ml water",
        ],
        steps: ["Blend.", "Add ice and sip slowly."],
      },
      {
        title: "Pineapple Lift",
        ingredients: [
          "1 cup pineapple",
          "1/2 banana",
          "lime juice",
          "250ml water",
        ],
        steps: ["Blend.", "Taste and adjust water."],
      },
      {
        title: "Berry Glow",
        ingredients: ["1 cup berries", "1 tbsp chia", "250ml water", "ice"],
        steps: ["Blend.", "Let sit 2 minutes."],
      },
      {
        title: "Cucumber Calm",
        ingredients: ["1 cucumber", "lime juice", "basil", "250ml water"],
        steps: ["Blend.", "Strain if desired."],
      },
      {
        title: "Carrot Sunny",
        ingredients: [
          "1 carrot",
          "1 orange (peeled)",
          "pinch turmeric",
          "200ml water",
        ],
        steps: ["Blend.", "Sip mid-morning."],
      },
      {
        title: "Reset Smooth",
        ingredients: [
          "1 green apple",
          "handful spinach",
          "1 tbsp chia",
          "250ml water",
        ],
        steps: ["Blend.", "Serve cold."],
      },
    ]

    return {
      day,
      focus: focuses[idx] ?? "Reset",
      schedule: [
        {
          time: "07:30",
          label: "Wake",
          details: "Water first. Keep it simple.",
        },
        {
          time: "10:30",
          label: "Detox drink",
          details: "Sip slowly + light movement.",
        },
        {
          time: "14:30",
          label: "Walk",
          details: "10–20 minutes after lunch.",
        },
        {
          time: "20:30",
          label: "Wind down",
          details: "Herbal tea + earlier bedtime.",
        },
      ],
      recipe: recipes[idx] ?? recipes[0]!,
    }
  }),
}
