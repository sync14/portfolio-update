import { useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Project from "./Project"
import Experience from "./components/Experience"
import Contact from "./components/Contact"

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className=" bg-black text-white scroll-smooth">
      <Navbar menuOpen={menuOpen} onMenuOpenChange={setMenuOpen} />
      <main className={`transition-[filter] duration-300 ${menuOpen ? "blur-sm" : ""}`}>
        <Hero/>
        <About/>
        <Skills/>
        <Project/>
        <Experience/>
        <Contact/>
      </main>
    </div>
    
  )
}

export default App