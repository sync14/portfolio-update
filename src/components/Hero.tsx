import { motion } from "motion/react"
import scrollToSection from "../scrollToSection"

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center px-6 pb-16 pt-28 md:px-12 md:py-24" id="home">
        <div className="absolute  left-[-8rem]top-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-24 -bottom-16 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <span className="absolute left-[8%] top-28 h-2 w-2 rounded-full bg-primary shadow-[0_0_18px_4px_rgba(37,139,255,.7)]" />
        <span className="absolute right-[12%] top-36 h-1.5 w-1.5 rotate-45 border border-primary/70" />
        <span className="absolute bottom-20 left-[45%] hidden h-3 w-3 rounded-full border border-primary/50 md:block" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1fr_auto] md:gap-8">
            <motion.article
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
                className="flex flex-col items-center text-center md:max-w-3xl md:items-start md:text-left"
            >
                <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-primary md:w-12" />
                    <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">Welcome</p>
                </div>
                <h1 className="text-4xl font-bold leading-tight tracking-wide sm:text-5xl md:text-6xl">
                    Hi, I'm <span className="text-primary">Soe Yan Naing</span>
                </h1>
                <p className="mt-4 text-xl font-bold text-heading sm:text-2xl md:text-3xl">
                    <span className="text-primary">Full Stack</span> Developer
                </p>
                <p className="my-6 max-w-xl text-base leading-relaxed text-body md:text-lg">
                    I love turning ideas into reality with modern web technologies.
                </p>
                <div className="flex flex-wrap justify-center gap-4 md:justify-start">
                    <a
                        href="#contact"
                        onClick={(event) => {
                            event.preventDefault()
                            scrollToSection("#contact")
                        }}
                        className="rounded-md border border-primary bg-primary px-6 py-3 font-bold text-background shadow-[0_10px_30px_rgba(37,139,255,.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-primary"
                    >
                        Contact Me
                    </a>
                    <a
                        href="/SoeYanNaingCV.pdf"
                        download
                        className="rounded-md border border-primary px-6 py-3 font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-background"
                    >
                        Download CV
                    </a>
                </div>
            </motion.article>

            <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="relative mx-auto w-[16rem] sm:w-76 md:w-88"
            >
                <div className="absolute -inset-4 rotate-6 rounded-[2.5rem] border border-primary/30" />
                <div className="absolute -inset-2 -rotate-3 rounded-[2.5rem] bg-surface/70 backdrop-blur-sm" />
                <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-surface p-3">
                    <img
                        src="/profile.png"
                        alt="Soe Yan Naing"
                        className="aspect-square w-full rounded-[1.75rem] object-cover"
                    />
                </div>
                <div className="absolute -bottom-4 -left-4 rounded-xl border border-primary/30 bg-surface px-4 py-3 shadow-xl sm:-left-8">
                    <p className="text-xs uppercase tracking-[0.2em] text-body">Building</p>
                    <p className="mt-1 font-bold text-primary">Modern Web Apps</p>
                </div>
                <span className="absolute -right-5 top-10 h-8 w-8 rounded-full border border-primary/40" />
            </motion.div>
        </div>
    </section>
  )
}

export default Hero