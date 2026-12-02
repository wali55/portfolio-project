import About from "@/components/About"
import Achievements from "@/components/Achievements"
import Contact from "@/components/Contact"
import Education from "@/components/Education"
import CreativeVision from "@/components/CreativeVision"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import { Navbar1 } from "@/components/navbar1"
import Skills from "@/components/Skills"
import FBPages from "@/components/FBPages"
import { ProductList1 } from "@/components/product-list1"

export default function Page() {
  return (
    <div className="bg-[#FFFAF0]">
      <Navbar1 />
      <Hero />
      <About />
      <ProductList1 />
      <FBPages />
      <Skills />
      <Achievements />
      <CreativeVision />
      <Education  />
      <Contact />
      <Footer />
    </div>
  )
}
