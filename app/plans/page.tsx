"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Calendar, Droplets } from "lucide-react"

import { NavBar } from "@/components/site/NavBar"
import { Footer } from "@/components/site/Footer"
import { Container } from "@/components/site/Container"
import { PlanCard } from "@/components/plans/PlanCard"
import { ShinyText } from "@/components/reactbits/ShinyText"
import { detoxPlans } from "@/lib/plans"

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

export default function PlansPage() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] overflow-hidden bg-gradient-to-br from-[#b8e45a] via-[#a8d45a] to-[#7cb342]">
        {/* Background watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[8rem] sm:text-[12rem] md:text-[16rem] lg:text-[20rem] font-black text-white/10 tracking-tighter whitespace-nowrap">
            Plans
          </span>
        </div>

        {/* Floating leaves */}
        <FloatingLeaf className="absolute top-20 left-[10%] text-white/20 w-12 h-16" delay={0} />
        <FloatingLeaf className="absolute top-40 right-[15%] text-white/20 w-8 h-12" delay={1} />
        <FloatingLeaf className="absolute bottom-20 left-[20%] text-white/15 w-10 h-14" delay={2} />

        <Container className="relative z-10 pt-32 pb-24">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                <ShinyText 
                  text="Detox Programs" 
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
              Choose Your
              <br />
              <span className="text-white/90">Wellness Journey</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/80 max-w-xl mx-auto mb-8"
            >
              Simple, structured detox plans designed to refresh your body and mind. 
              Pick a plan that fits your lifestyle.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-center gap-8"
            >
              <div className="flex items-center gap-2 text-white/90">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Flexible Schedules</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Droplets className="w-5 h-5" />
                <span className="font-medium">Hydration Focus</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Sparkles className="w-5 h-5" />
                <span className="font-medium">Natural Recipes</span>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 120L48 110C96 100 192 80 288 75C384 70 480 80 576 85C672 90 768 90 864 85C960 80 1056 70 1152 70C1248 70 1344 80 1392 85L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Plans Grid Section */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-[#a8d45a]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-[#E91E63]/5 rounded-full blur-3xl" />

        <Container className="relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-[#a8d45a]/10 text-[#7cb342] rounded-full text-sm font-semibold mb-4">
              Available Programs
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pick Your Perfect Plan
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Each plan includes daily schedules, signature recipes, and expert guidance 
              to help you achieve your wellness goals.
            </p>
          </motion.div>

          {/* Plan cards grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {detoxPlans.map((plan, index) => (
              <PlanCard key={plan.slug} plan={plan} index={index} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-16"
          >
            <p className="text-gray-500 mb-4">Not sure which plan is right for you?</p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#a8d45a] hover:bg-[#7cb342] text-white font-semibold rounded-full transition-colors group"
            >
              Get Personalized Recommendations
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
