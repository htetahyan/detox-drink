"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Clock, Check } from "lucide-react"

import { SpotlightCard } from "@/components/reactbits/SpotlightCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { DetoxPlan } from "@/lib/plans"

type PlanCardProps = {
  plan: DetoxPlan
  index?: number
}

export function PlanCard({ plan, index = 0 }: PlanCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard spotlightColor="rgba(168, 212, 90, 0.15)">
        <div className="bg-white rounded-3xl overflow-hidden">
          {/* Header with gradient */}
          <div className="relative bg-gradient-to-br from-[#a8d45a] to-[#7cb342] p-6">
            <div className="flex items-start justify-between gap-4">
              <Badge className="w-fit bg-white/20 text-white border-0 backdrop-blur-sm">
                {plan.badge}
              </Badge>
              <div className="relative -mt-2">
                <Image
                  src="/fresh-green-smoothie-clear-glass-bottle.png"
                  alt="Detox drink bottle"
                  width={120}
                  height={180}
                  className="h-24 w-auto rotate-6 drop-shadow-[0_18px_22px_rgba(0,0,0,0.25)]"
                />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mt-2">
              {plan.title}
            </h3>
            <p className="text-sm text-white/80 mt-1">{plan.summary}</p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Highlights */}
            <ul className="grid gap-2">
              {plan.highlights.slice(0, 4).map((h) => (
                <li key={h} className="flex items-start gap-2 text-gray-600 text-sm">
                  <Check className="w-4 h-4 text-[#a8d45a] mt-0.5 flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Clock className="w-4 h-4" />
                <span>{plan.days.length} days</span>
              </div>
              <Button 
                asChild 
                size="sm" 
                className="rounded-full bg-[#a8d45a] hover:bg-[#7cb342] text-white group"
              >
                <Link href={`/plans/${plan.slug}`}>
                  View Plan
                  <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}
