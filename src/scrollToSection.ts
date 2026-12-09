import { animate } from "motion"

let activeScroll: { stop: () => void } | undefined

const scrollToSection = (selector: string) => {
  const target = document.querySelector(selector)

  if (!target) {
    return
  }

  window.requestAnimationFrame(() => {
    activeScroll?.stop()

    const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0
    const targetPosition = Math.max(
      0,
      window.scrollY + target.getBoundingClientRect().top - headerHeight - 10,
    )
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    activeScroll = animate(window.scrollY, targetPosition, {
      duration: reducedMotion ? 0.25 : 0.75,
      ease: "easeInOut",
      onUpdate: (position) => {
        window.scrollTo({ top: position, behavior: "instant" })
      },
    })
  })
}

export default scrollToSection
