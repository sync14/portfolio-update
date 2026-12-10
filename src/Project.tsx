import { useEffect, useState } from "react"
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react"
import { motion } from "motion/react"

const gallery = [
  {
     title: "Dashboard Overview",
    category: "Platform overview",
    image: "/projects/eduview1.png",
  },
  {
    title: "Student",
    category: "Student Management",
    image: "/projects/eduview2.png",
  },
  {
    title: "Faculty Admin",
    category: "Faculty management",
    image: "/projects/eduview3.png",
  },
  {
    title: "Faculty Management",
    category: "Faculty mangement",
    image: "/projects/eduview4.png",
  },
  {
    title: "Subjects",
    category: "Subject management",
    image: "/projects/eduview5.png",
  },
  {
    title: "Assessments",
    category: "Assessment management",
    image: "/projects/eduview6.png",
  },
  {
    title: "Results",
    category: "Result management",
    image: "/projects/eduview7.png",
  },
  {
    title: "RABC",
    category: "Role-based access control",
    image: "/projects/eduview8.png",
  },

]

const Project = () => {
  const [activeImage, setActiveImage] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const current = gallery[activeImage]

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveImage((index) => (index + 1) % gallery.length)
    }, 3500)

    return () => window.clearInterval(intervalId)
  }, [isPlaying])

  const showImage = (index: number) => {
    setActiveImage((index + gallery.length) % gallery.length)
  }

  return (
    <section
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
      id="projects"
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
              Selected Work
            </p>
          </div>
          <h2 className="text-3xl font-bold tracking-wider md:text-5xl">
            My <span className="text-primary">Projects</span>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-body md:text-lg">
            A university management platform built to make academic
            administration easier.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="grid overflow-hidden rounded-3xl border border-white/10 bg-surface/70 shadow-2xl md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="relative flex min-w-0 flex-col p-5 sm:p-8">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-transparent" />
            <div className="relative flex h-72 min-h-64 flex-col overflow-hidden rounded-2xl border border-white/10 bg-background sm:h-104">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-xs font-semibold tracking-wide text-body">
                  EDUVIEW / {current.category.toUpperCase()}
                </span>
                <span className="ml-auto text-xs text-body">
                  {String(activeImage + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                </span>
              </div>

              <motion.div
                key={activeImage}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="relative grid flex-1 place-items-center overflow-hidden p-6 sm:p-10"
              >
                <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
                <img
                  src={current.image}
                  alt={`EduView ${current.title} screenshot`}
                  className="relative max-h-88 w-full rounded-lg object-contain drop-shadow-[0_12px_35px_rgba(37,139,255,.18)]"
                />
                <span className="absolute bottom-4 right-5 text-xs text-body/70">
                  {current.title}
                </span>
              </motion.div>
            </div>

            <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="whitespace-nowrap text-sm text-body">
                Preview {activeImage + 1} of {gallery.length}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => showImage(activeImage - 1)}
                  aria-label="Previous screenshot"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-heading transition-colors hover:border-primary hover:text-primary"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((playing) => !playing)}
                  aria-label={isPlaying ? "Pause image slideshow" : "Play image slideshow"}
                  aria-pressed={isPlaying}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-heading transition-colors hover:border-primary hover:text-primary"
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button
                  type="button"
                  onClick={() => showImage(activeImage + 1)}
                  aria-label="Next screenshot"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-heading transition-colors hover:border-primary hover:text-primary"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="relative mt-4 flex flex-wrap justify-center gap-2">
              {gallery.map((image, index) => (
                <button
                  key={image.title}
                  type="button"
                  onClick={() => showImage(index)}
                  aria-label={`Show screenshot ${index + 1}: ${image.title}`}
                  aria-current={activeImage === index ? "true" : undefined}
                  className={`grid h-8 min-w-8 place-items-center rounded-full px-2 text-xs font-bold transition-all duration-300 ${
                    activeImage === index
                      ? "bg-primary text-background"
                      : "bg-white/10 text-body hover:bg-white/20 hover:text-heading"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center border-t border-white/10 p-6 sm:p-9 md:border-l md:border-t-0 md:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Featured Project
            </p>
            <h3 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
              EduView
            </h3>
            <p className="mt-5 leading-relaxed text-body">
              An all-in-one university management platform for the University
              of Computer Studies (Pathein), supporting student enrollment,
              faculty management, course scheduling, and exam result tracking.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {["University Management", "Academic Administration", "Web Platform"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://eduview.onrender.com"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex w-fit items-center gap-2 rounded-md border border-primary bg-primary px-5 py-3 font-bold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-primary"
            >
              Visit Live Project
              <ArrowDownRight size={18} />
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  )
}

export default Project