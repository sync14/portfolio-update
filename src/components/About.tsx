import { motion } from "motion/react"

const About = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24" id="about">
        <div className="absolute right-10 top-24 h-2 w-2 rounded-full bg-primary shadow-[0_0_18px_4px_rgba(37,139,255,.7)]" />
        <div className="absolute bottom-28 right-1/4 h-1.5 w-1.5 rounded-full bg-primary/70" />

        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative grid w-full max-w-5xl items-center gap-10 md:grid-cols-[1fr_16rem]"
        >
            <div>
                <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-10 bg-primary" />
                    <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">My Story</p>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-wider">About <span className="text-primary">Me</span></h1>
                <div className="mt-8 border-l-2 border-primary/40 pl-5 md:pl-7">
                    <p className="text-md md:text-lg leading-relaxed text-body">I am a passionate Full Stack Developer with a strong foundation in web development. I enjoy creating dynamic and responsive web applications that provide seamless user experiences. My expertise lies in both front-end and back-end technologies, allowing me to build complete solutions from concept to deployment.</p>
                    <p className="mt-5 text-md md:text-lg leading-relaxed text-body">I am constantly learning and staying up-to-date with the latest industry trends and best practices. I thrive in collaborative environments and enjoy working on challenging projects that push the boundaries of my skills.</p>
                </div>
            </div>

            <div className="relative mx-auto aspect-square w-52 md:w-64">
                <div className="absolute inset-4 rotate-6 rounded-3xl border border-primary/30" />
                <div className="absolute inset-0 -rotate-6 rounded-3xl border border-white/10 bg-surface/70 backdrop-blur-sm" />
                <div className="absolute inset-0 grid place-items-center">
                    <div className="text-center">
                        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl border border-primary/40 bg-primary/10 text-3xl text-primary shadow-[0_0_30px_rgba(37,139,255,.12)]">
                            &lt;/&gt;
                        </div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-body">Full Stack</p>
                        <p className="mt-1 text-lg font-bold text-heading">Developer</p>
                    </div>
                </div>
                <span className="absolute -right-2 top-8 h-3 w-3 rotate-45 border border-primary/70" />
                <span className="absolute bottom-8 -left-3 h-5 w-5 rounded-full border border-primary/50" />
            </div>
        </motion.article>
    </section>
  )
}

export default About