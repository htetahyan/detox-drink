"use client"

import { motion } from "framer-motion"
import { ShoppingCart, Heart, Plus } from "lucide-react"

import { Container } from "@/components/site/Container"
import { Button } from "@/components/ui/button"

// Product type definition
interface Product {
  id: string
  name: string
  flavor: string
  price: number
  color: string
  gradient: string
  description: string
}

// Sample products data
const products: Product[] = [
  {
    id: "1",
    name: "Kiwi Fresh",
    flavor: "Kiwi",
    price: 4.99,
    color: "#7cb342",
    gradient: "from-[#a8d45a] to-[#7cb342]",
    description: "Pure refreshment with every sip. Made with premium organic kiwis.",
  },
  {
    id: "2",
    name: "Orange Bliss",
    flavor: "Orange",
    price: 5.49,
    color: "#ff9800",
    gradient: "from-[#ffb74d] to-[#ff9800]",
    description: "Sunshine in a can. Bursting with vitamin C and natural sweetness.",
  },
  {
    id: "3",
    name: "Apple Bliss",
    flavor: "Apple",
    price: 4.49,
    color: "#8bc34a",
    gradient: "from-[#aed581] to-[#8bc34a]",
    description: "Crisp, refreshing, and naturally sweet. The perfect pick-me-up.",
  },
]

// Drink Can SVG Component for each flavor
function DrinkCanSVG({ flavor, gradient }: { flavor: string; gradient: string }) {
  const getFlavorColor = () => {
    switch (flavor) {
      case "Kiwi":
        return { main: "#A8D45A", dark: "#7CB342", label: "#2E7D32" }
      case "Orange":
        return { main: "#FFB74D", dark: "#FF9800", label: "#E65100" }
      case "Apple":
        return { main: "#AED581", dark: "#8BC34A", label: "#558B2F" }
      default:
        return { main: "#A8D45A", dark: "#7CB342", label: "#2E7D32" }
    }
  }

  const colors = getFlavorColor()

  return (
    <svg viewBox="0 0 200 320" className="w-full h-full drop-shadow-2xl">
      <defs>
        <linearGradient id={`canGradient-${flavor}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={colors.dark} />
          <stop offset="30%" stopColor={colors.main} />
          <stop offset="50%" stopColor={colors.main} />
          <stop offset="70%" stopColor={colors.main} />
          <stop offset="100%" stopColor={colors.dark} />
        </linearGradient>
        <linearGradient id={`ribbonGradient-${flavor}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={colors.label} />
          <stop offset="50%" stopColor={colors.dark} />
          <stop offset="100%" stopColor={colors.label} />
        </linearGradient>
      </defs>
      
      {/* Can top */}
      <ellipse cx="100" cy="15" rx="85" ry="12" fill="#C0C0C0" />
      <ellipse cx="100" cy="12" rx="80" ry="10" fill="#E8E8E8" />
      
      {/* Can body */}
      <path d="M15 15 L15 290 Q15 305 100 305 Q185 305 185 290 L185 15" fill={`url(#canGradient-${flavor})`} />
      
      {/* Ribbon */}
      <path d="M15 100 Q100 115 185 100 L185 180 Q100 195 15 180 Z" fill={`url(#ribbonGradient-${flavor})`} />
      
      {/* Label */}
      <ellipse cx="100" cy="140" rx="55" ry="35" fill="white" />
      
      {/* Flavor icon on label */}
      {flavor === "Kiwi" && (
        <>
          <ellipse cx="100" cy="140" rx="40" ry="25" fill="#C5E1A5" />
          <ellipse cx="100" cy="140" rx="32" ry="20" fill="#A8D45A" />
          <ellipse cx="100" cy="140" rx="10" ry="6" fill="#FFF9C4" />
          {[...Array(10)].map((_, i) => {
            const angle = (i * 36 * Math.PI) / 180
            const x = 100 + Math.cos(angle) * 15
            const y = 140 + Math.sin(angle) * 10
            return <ellipse key={i} cx={x} cy={y} rx="1.5" ry="2" fill="#333" />
          })}
        </>
      )}
      {flavor === "Orange" && (
        <>
          <circle cx="100" cy="140" r="30" fill="#FFE0B2" />
          <circle cx="100" cy="140" r="25" fill="#FFB74D" />
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180
            const x1 = 100 + Math.cos(angle) * 8
            const y1 = 140 + Math.sin(angle) * 8
            const x2 = 100 + Math.cos(angle) * 22
            const y2 = 140 + Math.sin(angle) * 22
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#E65100"
                strokeWidth="1.5"
              />
            )
          })}
        </>
      )}
      {flavor === "Apple" && (
        <>
          <circle cx="100" cy="140" r="28" fill="#DCEDC8" />
          <circle cx="100" cy="140" r="22" fill="#AED581" />
          <ellipse cx="100" cy="128" rx="3" ry="4" fill="#558B2F" />
        </>
      )}
      
      {/* Text */}
      <text x="100" y="128" textAnchor="middle" fill={colors.label} fontSize="10" fontWeight="bold">FRESH PRODUCT</text>
      <text x="100" y="162" textAnchor="middle" fill={colors.label} fontSize="20" fontWeight="bold">{flavor}</text>
      <text x="100" y="176" textAnchor="middle" fill={colors.label} fontSize="8">AquaPop</text>
      
      {/* Can bottom */}
      <ellipse cx="100" cy="300" rx="85" ry="12" fill={colors.dark} />
    </svg>
  )
}

// Individual Product Card Component
function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative bg-gradient-to-b from-gray-50 to-white rounded-3xl p-6 md:p-8 transition-all duration-500 hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] hover:-translate-y-2">
        {/* Background glow effect */}
        <div 
          className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        />
        
        {/* Product image container */}
        <div className="relative h-48 md:h-56 mb-6 flex items-center justify-center">
          {/* Circular background */}
          <div 
            className={`absolute w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br ${product.gradient} opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500`}
          />
          
          {/* Can */}
          <motion.div 
            className="relative w-28 h-44 md:w-32 md:h-52 z-10"
            whileHover={{ scale: 1.05, rotate: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <DrinkCanSVG flavor={product.flavor} gradient={product.gradient} />
          </motion.div>
        </div>

        {/* Product info */}
        <div className="relative z-10 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
          <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</p>
          
          {/* Price */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl font-bold" style={{ color: product.color }}>
              ${product.price.toFixed(2)}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              aria-label="Add to wishlist"
            >
              <Heart className="w-5 h-5" />
            </motion.button>
            
            <Button
              className={`flex-1 max-w-[160px] rounded-full font-semibold text-white bg-gradient-to-r ${product.gradient} hover:opacity-90 group/btn`}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
              <Plus className="w-4 h-4 ml-1 opacity-0 -ml-4 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProductGrid() {
  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#a8d45a]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-[#ff9800]/5 rounded-full blur-3xl" />
      
      {/* Floating leaves */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-[15%] opacity-20"
      >
        <svg width="40" height="50" viewBox="0 0 60 80" fill="none">
          <path d="M30 75 C30 75 5 55 5 30 C5 15 30 5 30 5 C30 5 55 15 55 30 C55 55 30 75 30 75Z" fill="#4CAF50"/>
        </svg>
      </motion.div>
      
      <Container>
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 bg-[#a8d45a]/10 text-[#7cb342] rounded-full text-sm font-semibold mb-4"
          >
            New Arrivals
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Healthy living was done
            <br />
            <span className="text-[#a8d45a]">with fruit juice</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto"
          >
            Discover our refreshing range of organic fruit juices, crafted to energize your day 
            and nourish your body with nature&apos;s best ingredients.
          </motion.p>
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8 border-[#a8d45a] text-[#7cb342] hover:bg-[#a8d45a] hover:text-white transition-all duration-300"
          >
            View All Products
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
