import type { DetoxPlan } from "@/lib/plans/types"

export const threeDayPlan: DetoxPlan = {
  slug: "3-day",
  title: "3-Day Reset",
  badge: "Quick Reset",
  summary:
    "A simple, gentle reset for busy weeks. Light structure, big hydration, and easy-to-make blends.",
  highlights: [
    "Beginner-friendly",
    "Minimal prep",
    "Feel lighter & energized",
    "No extreme fasting",
  ],
  includes: [
    "Daily hydration schedule",
    "1 signature detox recipe per day",
    "Shopping list guidance",
    "Tips for cravings & sleep",
  ],
  days: [
    {
      day: 1,
      focus: "Hydration + digestion",
      schedule: [
        {
          time: "07:30",
          label: "Wake",
          details: "Warm water + a squeeze of lemon.",
        },
        {
          time: "10:30",
          label: "Mid-morning",
          details: "Herbal tea or coconut water.",
        },
        {
          time: "14:00",
          label: "Afternoon",
          details: "Walk 15 minutes + sip water steadily.",
        },
        {
          time: "19:30",
          label: "Evening",
          details: "Light dinner + early bedtime.",
        },
      ],
      recipe: {
        title: "Green Glow",
        ingredients: [
          "1 cucumber",
          "1 green apple",
          "1 handful spinach",
          "1/2 lemon (juiced)",
          "1 thumb ginger",
          "250ml cold water",
        ],
        steps: [
          "Blend everything until silky.",
          "Strain if you prefer a lighter texture.",
          "Serve cold with ice.",
        ],
      },
    },
    {
      day: 2,
      focus: "Energy + clarity",
      schedule: [
        {
          time: "07:30",
          label: "Wake",
          details: "Water first. Keep caffeine lighter today.",
        },
        {
          time: "11:00",
          label: "Boost",
          details: "Detox drink + protein-forward snack.",
        },
        {
          time: "15:30",
          label: "Reset",
          details: "Stretch 5 minutes. Refill water bottle.",
        },
        {
          time: "20:00",
          label: "Wind down",
          details: "Magnesium-rich foods. Screen-off early.",
        },
      ],
      recipe: {
        title: "Citrus Spark",
        ingredients: [
          "1 orange (peeled)",
          "1/2 lemon (juiced)",
          "1 carrot",
          "1/2 tsp turmeric",
          "pinch black pepper",
          "200ml water",
        ],
        steps: [
          "Blend until smooth.",
          "Add extra water to taste.",
          "Sip slowly mid-morning.",
        ],
      },
    },
    {
      day: 3,
      focus: "Glow + balance",
      schedule: [
        {
          time: "07:30",
          label: "Wake",
          details: "Water + gentle breathing (2 minutes).",
        },
        {
          time: "12:00",
          label: "Lunch",
          details: "Colorful plate: greens + healthy fats.",
        },
        {
          time: "16:00",
          label: "Hydrate",
          details: "Water or herbal tea. Light walk.",
        },
        {
          time: "21:00",
          label: "Sleep prep",
          details: "Set tomorrow up: prep fruit + greens.",
        },
      ],
      recipe: {
        title: "Berry Cleanse",
        ingredients: [
          "1 cup berries (mixed)",
          "1/2 banana",
          "1 tbsp chia",
          "250ml almond milk or water",
          "ice",
        ],
        steps: [
          "Blend until creamy.",
          "Let sit 2–3 minutes for chia.",
          "Top with a few berries.",
        ],
      },
    },
  ],
}
