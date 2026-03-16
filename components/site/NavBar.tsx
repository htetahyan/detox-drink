"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Search, ShoppingCart, User, Menu, X } from "lucide-react"

import { Container } from "@/components/site/Container"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/plans", label: "Plans" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.08)]"
            : "bg-transparent"
        }`}
      >
        <Container>
          <nav className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2"
              >
                {/* Water Drop Logo Icon */}
                <svg
                  width="36"
                  height="40"
                  viewBox="0 0 36 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-[#a8d45a]"
                >
                  <path
                    d="M18 0C18 0 0 18 0 28C0 34.627 8.059 40 18 40C27.941 40 36 34.627 36 28C36 18 18 0 18 0ZM18 36C10.268 36 4 32.418 4 28C4 22 18 8 18 8C18 8 32 22 32 28C32 32.418 25.732 36 18 36Z"
                    fill="currentColor"
                  />
                  <ellipse cx="18" cy="28" rx="10" ry="8" fill="rgba(255,255,255,0.4)" />
                </svg>
                <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                  isScrolled ? "text-gray-900" : "text-white"
                }`}>
                  AquaPop
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors duration-300 group ${
                    isScrolled
                      ? "text-gray-600 hover:text-[#a8d45a]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#a8d45a] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-[#a8d45a]"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-[#a8d45a]"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full transition-colors duration-300 relative ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-[#a8d45a]"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {/* Cart Badge */}
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#e91e63] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  2
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`hidden sm:flex p-2 rounded-full transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-[#a8d45a]"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2 rounded-full transition-colors duration-300 ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100"
                    : "text-white hover:bg-white/10"
                }`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </nav>
        </Container>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-40 lg:hidden"
          >
            <div className="mx-4 bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] overflow-hidden">
              <div className="p-4 space-y-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center px-4 py-3 text-gray-700 hover:text-[#a8d45a] hover:bg-[#a8d45a]/5 rounded-xl transition-all duration-200 font-medium"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="pt-2 mt-2 border-t border-gray-100"
                >
                  <Button className="w-full bg-[#a8d45a] hover:bg-[#7cb342] text-white font-semibold rounded-xl py-3">
                    Shop Now
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
