"use client"

import { motion } from "framer-motion"
import { Clock, Check, Utensils, ChevronRight } from "lucide-react"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { DetoxPlan } from "@/lib/plans"

type PlanDetailsProps = {
  plan: DetoxPlan
}

export function PlanDetails({ plan }: PlanDetailsProps) {
  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-6"
      >
        {/* Highlights Card */}
        <Card className="border-0 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] bg-white rounded-2xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-[#a8d45a] to-[#7cb342]" />
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#a8d45a]/10 flex items-center justify-center">
                <Check className="w-4 h-4 text-[#7cb342]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Highlights</h3>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-3">
              {plan.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#a8d45a] flex-shrink-0" />
                  <span className="text-gray-600">{h}</span>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Includes Card */}
        <Card className="border-0 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] bg-white rounded-2xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-[#E91E63] to-[#C2185B]" />
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#E91E63]/10 flex items-center justify-center">
                <Utensils className="w-4 h-4 text-[#E91E63]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">What&apos;s Included</h3>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-3">
              {plan.includes.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#E91E63] flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* Daily Schedule */}
      <div className="space-y-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl font-bold text-gray-900"
        >
          Daily Schedule
        </motion.h2>

        <div className="grid gap-6">
          {plan.days.map((day, dayIndex) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * dayIndex }}
            >
              <Card className="border-0 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] bg-white rounded-2xl overflow-hidden">
                {/* Day Header */}
                <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a8d45a] to-[#7cb342] flex items-center justify-center text-white font-bold">
                        {day.day}
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Day {day.day}</p>
                        <p className="font-semibold text-gray-900">{day.focus}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Schedule */}
                    <div className="space-y-4">
                      <h4 className="font-medium text-gray-900 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#a8d45a]" />
                        Timeline
                      </h4>
                      <div className="space-y-3">
                        {day.schedule.map((slot, slotIndex) => (
                          <motion.div
                            key={`${day.day}-${slot.time}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.05 * slotIndex }}
                            className="flex gap-4 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                          >
                            <span className="text-sm font-medium text-[#7cb342] w-12 flex-shrink-0">
                              {slot.time}
                            </span>
                            <div>
                              <p className="font-medium text-gray-900 text-sm">{slot.label}</p>
                              <p className="text-sm text-gray-500">{slot.details}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Recipe */}
                    <div className="space-y-4">
                      <h4 className="font-medium text-gray-900 flex items-center gap-2">
                        <Utensils className="w-4 h-4 text-[#E91E63]" />
                        Signature Recipe: {day.recipe.title}
                      </h4>
                      <div className="p-4 rounded-xl bg-gradient-to-br from-[#a8d45a]/5 to-[#7cb342]/5 border border-[#a8d45a]/10">
                        <div className="space-y-3">
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                              Ingredients
                            </p>
                            <ul className="grid gap-1">
                              {day.recipe.ingredients.map((ing) => (
                                <li key={ing} className="flex items-center gap-2 text-sm text-gray-600">
                                  <ChevronRight className="w-3 h-3 text-[#a8d45a]" />
                                  {ing}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <Separator className="bg-[#a8d45a]/20" />
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                              Steps
                            </p>
                            <ol className="grid gap-1">
                              {day.recipe.steps.map((step, i) => (
                                <li key={step} className="flex items-start gap-2 text-sm text-gray-600">
                                  <span className="w-5 h-5 rounded-full bg-[#a8d45a]/10 flex items-center justify-center text-xs text-[#7cb342] font-medium flex-shrink-0 mt-0.5">
                                    {i + 1}
                                  </span>
                                  {step}
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
