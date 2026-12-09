import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Project from "./Project"
import Experience from "./components/Experience"
import Contact from "./components/Contact"

const App = () => {
  return (
    <div className=" bg-black text-white scroll-smooth">
      <Navbar/>
      <Hero/>
      <About/>
      <Skills/>
      <Project/>
      <Experience/>
      <Contact/>
    </div>
    
  )
}

export default App