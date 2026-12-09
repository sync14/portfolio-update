import {
  ArrowUpRight,
  Code,
  Mail,
  Phone,
  Users,
} from "lucide-react"
import { motion } from "motion/react"

const contactMethods = [
  {
    label: "Email",
    value: "sync14320@gmail.com",
    href: "mailto:sync14320@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "09971882095",
    href: "tel:09971882095",
    icon: Phone,
  },
]

const socialLinks = [
  { label: "GitHub", href: "https://github.com/sync14", icon: Code },
  { label: "Facebook", href: "https://www.facebook.com/share/1Mhq5dxxmW/", icon: Users },
]

const Contact = () => {
  return (
    <section
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
      id="contact"
    >
      <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">
              Get In Touch
            </p>
          </div>
          <h2 className="text-3xl font-bold tracking-wider md:text-5xl">
            Contact <span className="text-primary">Me</span>
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-body md:text-lg">
            Reach out by phone or email, or connect with me on social media.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {contactMethods.map((method, index) => {
            const Icon = method.icon

            return (
              <motion.a
                key={method.label}
                href={method.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-surface/70 p-5 transition-colors duration-300 hover:border-primary/40 sm:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon size={21} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-[0.2em] text-body">
                    {method.label}
                  </span>
                  <span className="mt-1 block break-all font-semibold text-heading transition-colors group-hover:text-primary">
                    {method.value}
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-body transition-colors group-hover:text-primary"
                />
              </motion.a>
            )
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="mr-1 text-sm font-semibold text-body">Find me on</span>
          {socialLinks.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/70 px-4 py-2.5 text-sm font-bold text-heading transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Icon size={17} />
                {link.label}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Contact