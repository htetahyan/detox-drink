"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/site/Container"
import { Button } from "@/components/ui/button"
import { ShinyText } from "@/components/reactbits/ShinyText"

// Floating fruit/leaf component
function FloatingElement({
  children,
  className,
  delay = 0,
  duration = 6,
  rotate = false,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  rotate?: boolean
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: rotate ? [0, 5, -5, 0] : 0,
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

// Kiwi SVG component
function KiwiSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Kiwi outer skin */}
      <ellipse cx="50" cy="50" rx="48" ry="46" fill="#8B7355" />
      <ellipse cx="50" cy="50" rx="44" ry="42" fill="#A0522D" />
      {/* Kiwi inner flesh */}
      <ellipse cx="50" cy="50" rx="38" ry="36" fill="#C5E1A5" />
      <ellipse cx="50" cy="50" rx="34" ry="32" fill="#A8D45A" />
      {/* Kiwi center */}
      <ellipse cx="50" cy="50" rx="8" ry="10" fill="#FFF9C4" />
      {/* Kiwi seeds - arranged in circle */}
      {[...Array(16)].map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180
        const x = 50 + Math.cos(angle) * 18
        const y = 50 + Math.sin(angle) * 14
        return <ellipse key={i} cx={x} cy={y} rx="2" ry="3" fill="#333" />
      })}
    </svg>
  )
}

// Kiwi Half SVG component (showing the inside)
function KiwiHalfSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer skin */}
      <path d="M10 50 Q10 10 50 5 Q90 10 90 50 Q90 90 50 95 Q10 90 10 50" fill="#8B7355" />
      <path d="M15 50 Q15 15 50 10 Q85 15 85 50" fill="#A0522D" />
      {/* Inner flesh */}
      <ellipse cx="50" cy="52" rx="32" ry="30" fill="#C5E1A5" />
      <ellipse cx="50" cy="52" rx="28" ry="26" fill="#A8D45A" />
      {/* Center core */}
      <ellipse cx="50" cy="52" rx="8" ry="6" fill="#FFF9C4" />
      {/* Seeds in star pattern */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x = 50 + Math.cos(angle) * 15
        const y = 52 + Math.sin(angle) * 12
        return <ellipse key={i} cx={x} cy={y} rx="1.5" ry="2.5" fill="#333" />
      })}
      {/* Radial lines */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        const x1 = 50 + Math.cos(angle) * 8
        const y1 = 52 + Math.sin(angle) * 6
        const x2 = 50 + Math.cos(angle) * 22
        const y2 = 52 + Math.sin(angle) * 17
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#7CB342"
            strokeWidth="1"
            opacity="0.5"
          />
        )
      })}
    </svg>
  )
}

// Leaf SVG component
function LeafSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M30 75 C30 75 5 55 5 30 C5 15 30 5 30 5 C30 5 55 15 55 30 C55 55 30 75 30 75Z"
        fill="#4CAF50"
      />
      <path
        d="M30 75 L30 10"
        stroke="#2E7D32"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M30 20 Q20 25 15 30"
        stroke="#2E7D32"
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M30 35 Q40 40 45 45"
        stroke="#2E7D32"
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M30 50 Q20 55 18 60"
        stroke="#2E7D32"
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
    </svg>
  )
}

// Drink Can Component
function DrinkCan() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        {/* Can body */}
        <div className="relative w-48 h-72 sm:w-56 sm:h-80 md:w-64 md:h-96">
          {/* Can shadow */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-40 h-8 bg-black/20 blur-xl rounded-full" />
          
          {/* Can SVG */}
          <svg viewBox="0 0 200 320" className="w-full h-full drop-shadow-2xl">
            {/* Can top rim */}
            <ellipse cx="100" cy="15" rx="85" ry="12" fill="#C0C0C0" />
            <ellipse cx="100" cy="12" rx="80" ry="10" fill="#E8E8E8" />
            
            {/* Can body gradient */}
            <defs>
              <linearGradient id="canGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7CB342" />
                <stop offset="30%" stopColor="#9BC53D" />
                <stop offset="50%" stopColor="#A8D45A" />
                <stop offset="70%" stopColor="#9BC53D" />
                <stop offset="100%" stopColor="#7CB342" />
              </linearGradient>
              <linearGradient id="ribbonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2E7D32" />
                <stop offset="50%" stopColor="#4CAF50" />
                <stop offset="100%" stopColor="#2E7D32" />
              </linearGradient>
            </defs>
            
            {/* Can body */}
            <path d="M15 15 L15 290 Q15 305 100 305 Q185 305 185 290 L185 15" fill="url(#canGradient)" />
            
            {/* Ribbon/wrap */}
            <path d="M15 100 Q100 115 185 100 L185 180 Q100 195 15 180 Z" fill="url(#ribbonGradient)" />
            
            {/* Label circle */}
            <ellipse cx="100" cy="140" rx="55" ry="35" fill="white" />
            
            {/* Kiwi on label */}
            <ellipse cx="100" cy="140" rx="45" ry="28" fill="#C5E1A5" />
            <ellipse cx="100" cy="140" rx="38" ry="23" fill="#A8D45A" />
            <ellipse cx="100" cy="140" rx="12" ry="8" fill="#FFF9C4" />
            {/* Seeds */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180
              const x = 100 + Math.cos(angle) * 18
              const y = 140 + Math.sin(angle) * 12
              return <ellipse key={i} cx={x} cy={y} rx="2" ry="2.5" fill="#333" />
            })}
            
            {/* Text */}
            <text x="100" y="128" textAnchor="middle" fill="#2E7D32" fontSize="10" fontWeight="bold">FRESH PRODUCT</text>
            <text x="100" y="160" textAnchor="middle" fill="#2E7D32" fontSize="24" fontWeight="bold">Kiwi</text>
            <text x="100" y="175" textAnchor="middle" fill="#2E7D32" fontSize="8">AquaPop</text>
            
            {/* Can bottom */}
            <ellipse cx="100" cy="300" rx="85" ry="12" fill="#7CB342" />
            <ellipse cx="100" cy="303" rx="80" ry="8" fill="#689F38" />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function HomeHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#b8e45a] via-[#a8d45a] to-[#7cb342]">
      {/* Background watermark - static, no parallax */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[10rem] sm:text-[14rem] md:text-[20rem] lg:text-[26rem] font-black text-white/5 tracking-tighter whitespace-nowrap">
          AquaPop
        </span>
      </div>

      {/* Floating decorative elements - fewer, more subtle */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Kiwi - top left */}
        <FloatingElement
          className="absolute top-[10%] left-[3%] w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 opacity-80"
          delay={0.2}
          duration={8}
          rotate
        >
          <KiwiHalfSVG className="w-full h-full drop-shadow-lg" />
        </FloatingElement>

        {/* Kiwi - top right */}
        <FloatingElement
          className="absolute top-[15%] right-[5%] w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 opacity-70"
          delay={0.4}
          duration={7}
          rotate
        >
          <KiwiSVG className="w-full h-full drop-shadow-lg" />
        </FloatingElement>

        {/* Leaf - right side only */}
        <FloatingElement
          className="absolute top-[30%] right-[15%] w-8 h-12 sm:w-10 sm:h-14 opacity-60"
          delay={0.6}
          duration={9}
          rotate
        >
          <LeafSVG className="w-full h-full drop-shadow-md rotate-45" />
        </FloatingElement>
      </div>

      {/* Main content - no parallax scroll effects */}
      <Container className="relative z-10 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-20 lg:py-0">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                <ShinyText 
                  text="Fresh Organic Juice" 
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
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              We Care Deeply
              <br />
              About Your
              <br />
              <span className="text-white/90">Mental State</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-lg text-white/80 max-w-lg mx-auto lg:mx-0 mb-8"
            >
              Refresh your mind and body with our all-natural fruit juices. 
              Packed with vitamins and made from the freshest organic ingredients.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                className="bg-white text-[#7cb342] hover:bg-white/90 rounded-full px-8 font-semibold group"
              >
                Shop Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-[#7cb342] hover:bg-white/10 rounded-full px-8 font-semibold backdrop-blur-sm"
              >
                Learn More
              </Button>
            </motion.div>
          </motion.div>

          {/* Right content - Drink Can */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center items-center order-1 lg:order-2"
          >
            <DrinkCan />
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
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
