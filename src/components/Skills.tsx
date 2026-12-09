import { motion } from "motion/react"

const skills = [
  { name: "React", category: "Frontend", mark: "Re" },
  { name: "Tailwind CSS", category: "Frontend", mark: "Tw" },
  { name: "TypeScript", category: "Language", mark: "Ts" },
  { name: "Node.js", category: "Backend", mark: "No" },
  { name: "Express", category: "Backend", mark: "Ex" },
  { name: "MongoDB", category: "Database", mark: "Mo" },
  { name: "PostgreSQL", category: "Database", mark: "Pg" },
  { name: "Git", category: "Tools", mark: "Gi" },
  { name: "GitHub", category: "Tools", mark: "Gh" },
]

const Skills = () => {
  return (
    <section
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
      id="skills"
    >
      <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">
              What I Work With
            </p>
          </div>
          <h2 className="text-3xl font-bold tracking-wider md:text-5xl">
            My <span className="text-primary">Skills</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-body md:text-lg">
            Technologies and tools I use to build reliable, modern web
            applications from the interface to the database.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <motion.article
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/70 p-5 transition-colors duration-300 hover:border-primary/40 sm:p-6"
            >
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/0 blur-2xl transition-colors duration-300 group-hover:bg-primary/20" />
              <div className="relative flex items-center gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 font-mono text-lg font-bold text-primary transition-all duration-300 group-hover:border-primary/60 group-hover:bg-primary/20">
                  {skill.mark}
                </div>
                <div>
                  <h3 className="font-bold text-heading">{skill.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-body">
                    {skill.category}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
