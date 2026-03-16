"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, Clock, Check } from "lucide-react"

import { NavBar } from "@/components/site/NavBar"
import { Footer } from "@/components/site/Footer"
import { Container } from "@/components/site/Container"
import { PlanDetails } from "@/components/plans/PlanDetails"
import { ShinyText } from "@/components/reactbits/ShinyText"
import { Button } from "@/components/ui/button"
import type { DetoxPlan } from "@/lib/plans"

// Floating leaf component
function FloatingLeaf({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      className={className}
    >
      <svg width="40" height="50" viewBox="0 0 60 80" fill="none">
        <path d="M30 75 C30 75 5 55 5 30 C5 15 30 5 30 5 C30 5 55 15 55 30 C55 55 30 75 30 75Z" fill="currentColor"/>
      </svg>
    </motion.div>
  )
}

interface PlanPageClientProps {
  plan: DetoxPlan
}

export function PlanPageClient({ plan }: PlanPageClientProps) {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#b8e45a] via-[#a8d45a] to-[#7cb342]">
        {/* Background watermark - static, no parallax */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="text-[5rem] sm:text-[8rem] md:text-[12rem] lg:text-[16rem] font-black text-white/5 tracking-tighter whitespace-nowrap">
            {plan.days.length}-Day
          </span>
        </div>

        {/* Floating leaves - fewer, more subtle */}
        <FloatingLeaf className="absolute top-20 left-[10%] text-white/15 w-10 h-12" delay={0} />
        <FloatingLeaf className="absolute top-40 right-[15%] text-white/15 w-8 h-10" delay={1} />

        <Container className="relative z-10 pt-32 pb-16">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button 
              asChild 
              variant="outline" 
              size="sm" 
              className="rounded-full bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm mb-8"
            >
              <Link href="/plans">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Plans
              </Link>
            </Button>
          </motion.div>

          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                <ShinyText 
                  text={plan.badge} 
                  color="rgba(255,255,255,0.9)"
                  shineColor="#ffffff"
                  speed={3}
                  spread={100}
                  className="font-semibold"
                />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
            >
              {plan.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/80 max-w-xl mb-8"
            >
              {plan.summary}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-6 flex-wrap"
            >
              <div className="flex items-center gap-2 text-white/90">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">{plan.days.length} Days</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Clock className="w-5 h-5" />
                <span className="font-medium">Daily Schedule</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Check className="w-5 h-5" />
                <span className="font-medium">{plan.includes.length} Inclusions</span>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Bottom wave - extended to prevent line */}
        <div className="absolute bottom-[-2px] left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
            preserveAspectRatio="none"
            style={{ display: 'block' }}
          >
            <path
              d="M0 120L48 110C96 100 192 80 288 75C384 70 480 80 576 85C672 90 768 90 864 85C960 80 1056 70 1152 70C1248 70 1344 80 1392 85L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <Container>
          <PlanDetails plan={plan} />
        </Container>
      </section>

      <Footer />
    </div>
  )
}
