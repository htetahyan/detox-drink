"use client"

import { motion } from "framer-motion"
import { Leaf, Droplets, Heart, Sparkles, ArrowRight } from "lucide-react"

import { Container } from "@/components/site/Container"
import { Button } from "@/components/ui/button"
import { RotatingText } from "@/components/reactbits/RotatingText"

// Strawberry Drink Can SVG
function StrawberryCanSVG() {
  return (
    <svg viewBox="0 0 200 320" className="w-full h-full drop-shadow-2xl">
      <defs>
        <linearGradient id="strawberryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C2185B" />
          <stop offset="30%" stopColor="#E91E63" />
          <stop offset="50%" stopColor="#F48FB1" />
          <stop offset="70%" stopColor="#E91E63" />
          <stop offset="100%" stopColor="#C2185B" />
        </linearGradient>
        <linearGradient id="strawberryRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#880E4F" />
          <stop offset="50%" stopColor="#C2185B" />
          <stop offset="100%" stopColor="#880E4F" />
        </linearGradient>
      </defs>
      
      {/* Can top */}
      <ellipse cx="100" cy="15" rx="85" ry="12" fill="#C0C0C0" />
      <ellipse cx="100" cy="12" rx="80" ry="10" fill="#E8E8E8" />
      
      {/* Can body */}
      <path d="M15 15 L15 290 Q15 305 100 305 Q185 305 185 290 L185 15" fill="url(#strawberryGradient)" />
      
      {/* Ribbon */}
      <path d="M15 100 Q100 115 185 100 L185 180 Q100 195 15 180 Z" fill="url(#strawberryRibbon)" />
      
      {/* Label */}
      <ellipse cx="100" cy="140" rx="55" ry="35" fill="white" />
      
      {/* Strawberry icon */}
      <ellipse cx="100" cy="142" rx="25" ry="22" fill="#FCE4EC" />
      <path d="M85 140 Q100 125 115 140 Q115 158 100 162 Q85 158 85 140" fill="#F48FB1" />
      <path d="M95 128 L100 122 L105 128" fill="#4CAF50" />
      <ellipse cx="92" cy="145" rx="2" ry="3" fill="#C2185B" />
      <ellipse cx="108" cy="145" rx="2" ry="3" fill="#C2185B" />
      <ellipse cx="100" cy="152" rx="2" ry="3" fill="#C2185B" />
      
      {/* Text */}
      <text x="100" y="128" textAnchor="middle" fill="#880E4F" fontSize="10" fontWeight="bold">FRESH PRODUCT</text>
      <text x="100" y="162" textAnchor="middle" fill="#880E4F" fontSize="18" fontWeight="bold">Strawberry</text>
      <text x="100" y="176" textAnchor="middle" fill="#880E4F" fontSize="8">AquaPop</text>
      
      {/* Can bottom */}
      <ellipse cx="100" cy="300" rx="85" ry="12" fill="#C2185B" />
    </svg>
  )
}

// Strawberry SVG for decoration
function StrawberrySVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Strawberry body */}
      <path 
        d="M40 95 C20 95 10 75 10 50 C10 30 25 15 40 15 C55 15 70 30 70 50 C70 75 60 95 40 95Z" 
        fill="#E91E63" 
      />
      {/* Highlight */}
      <ellipse cx="30" cy="45" rx="8" ry="12" fill="#F48FB1" opacity="0.6" />
      {/* Seeds */}
      {[...Array(12)].map((_, i) => {
        const x = 20 + (i % 4) * 15 + Math.random() * 5
        const y = 35 + Math.floor(i / 4) * 15 + Math.random() * 5
        return <circle key={i} cx={x} cy={y} r="2" fill="#FFEB3B" />
      })}
      {/* Leaves */}
      <path d="M40 15 L30 5 L40 10 L50 5 Z" fill="#4CAF50" />
      <path d="M40 15 L25 12 L35 8 Z" fill="#4CAF50" />
      <path d="M40 15 L55 12 L45 8 Z" fill="#4CAF50" />
    </svg>
  )
}

// Benefit item component
function BenefitItem({ 
  icon: Icon, 
  title, 
  description, 
  delay 
}: { 
  icon: React.ElementType
  title: string
  description: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="flex items-start gap-4 group"
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[#E91E63]/10 flex items-center justify-center group-hover:bg-[#E91E63] group-hover:text-white transition-all duration-300">
        <Icon className="w-6 h-6 text-[#E91E63] group-hover:text-white transition-colors" />
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </motion.div>
  )
}

export function Features() {
  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Pink circular background */}
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-[#FCE4EC] via-[#F8BBD9] to-[#F48FB1] rounded-full"
              />
              
              {/* Strawberry decoration - top left */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 w-20 h-24 z-10"
              >
                <StrawberrySVG className="w-full h-full drop-shadow-lg" />
              </motion.div>
              
              {/* Strawberry decoration - bottom right */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-2 right-8 w-16 h-20 z-10"
              >
                <StrawberrySVG className="w-full h-full drop-shadow-lg" />
              </motion.div>
              
              {/* Leaf decorations */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-1/4 -right-6 w-10 h-14"
              >
                <svg viewBox="0 0 60 80" fill="none">
                  <path d="M30 75 C30 75 5 55 5 30 C5 15 30 5 30 5 C30 5 55 15 55 30 C55 55 30 75 30 75Z" fill="#4CAF50"/>
                </svg>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-1/4 -left-4 w-8 h-12"
              >
                <svg viewBox="0 0 60 80" fill="none">
                  <path d="M30 75 C30 75 5 55 5 30 C5 15 30 5 30 5 C30 5 55 15 55 30 C55 55 30 75 30 75Z" fill="#4CAF50"/>
                </svg>
              </motion.div>
              
              {/* Drink Can */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                animate={{ y: [0, -10, 0] }}
                className="absolute inset-0 flex items-center justify-center p-12"
              >
                <div className="w-32 h-52 md:w-40 md:h-64">
                  <StrawberryCanSVG />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content Section */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#E91E63]/10 text-[#C2185B] rounded-full text-sm font-semibold mb-4">
                Our Pride
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Fuel Your Energy,
                <br />
                <span className="text-[#E91E63]">
                  <RotatingText
                    texts={["Anytime", "Anywhere", "Always"]}
                    transitionType="blur"
                    timing={2000}
                    className="inline-flex min-w-[140px] justify-start"
                  />
                </span>
              </h2>
              <p className="text-gray-500 leading-relaxed">
                In today&apos;s fast-paced world, staying energized throughout the day is essential. 
                Whether you&apos;re tackling a busy work schedule, hitting the gym, or simply enjoying 
                a moment of relaxation, having a reliable source of energy can make all the difference.
              </p>
            </motion.div>

            {/* Benefits list */}
            <div className="space-y-6">
              <BenefitItem
                icon={Leaf}
                title="100% Natural Ingredients"
                description="Made with real fruits, no artificial colors or preservatives."
                delay={0.1}
              />
              <BenefitItem
                icon={Droplets}
                title="Hydration Boost"
                description="Electrolyte-rich formula to keep you hydrated all day."
                delay={0.2}
              />
              <BenefitItem
                icon={Heart}
                title="Good for Your Heart"
                description="Packed with antioxidants that support cardiovascular health."
                delay={0.3}
              />
              <BenefitItem
                icon={Sparkles}
                title="Vitamin Enriched"
                description="High in Vitamin C and other essential nutrients."
                delay={0.4}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Button
                size="lg"
                className="bg-[#E91E63] hover:bg-[#C2185B] text-white rounded-full px-8 font-semibold group"
              >
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
