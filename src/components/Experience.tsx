import { BriefcaseBusiness, CalendarDays, GraduationCap, MapPin } from "lucide-react"
import { motion } from "motion/react"

const experience = [
  {
    type: "Education",
    title: "Student",
    organization: "University of Computer Studies (Pathein)",
    period: "2016 – 2024",
    icon: GraduationCap,
  },
  {
    type: "Work Experience",
    title: "Junior Inventory",
    organization: "Denko Petro Chemical Management (SLP)",
    period: "May 2025 – Present",
    location: "Hlaing Thar Yar Township, Yangon",
    icon: BriefcaseBusiness,
  },
]

const Experience = () => {
  return (
    <section
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
      id="experience"
    >
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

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
              My Journey
            </p>
          </div>
          <h2 className="text-3xl font-bold tracking-wider md:text-5xl">
            Experience &amp; <span className="text-primary">Education</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {experience.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/70 p-6 transition-colors duration-300 hover:border-primary/40 sm:p-8"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/0 blur-2xl transition-colors duration-300 group-hover:bg-primary/15" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-heading sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base font-semibold leading-relaxed text-primary">
                    {item.organization}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-body">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={16} className="text-primary" />
                      {item.period}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={16} className="text-primary" />
                        {item.location}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience