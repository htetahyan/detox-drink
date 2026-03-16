import { HomeHero } from "@/components/home/HomeHero"
import { ProductGrid } from "@/components/home/ProductGrid"
import { Features } from "@/components/home/Features"
import { Footer } from "@/components/site/Footer"
import { NavBar } from "@/components/site/NavBar"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main>
        <HomeHero />
        <ProductGrid />
        <Features />
      </main>
      <Footer />
    </div>
  )
}
