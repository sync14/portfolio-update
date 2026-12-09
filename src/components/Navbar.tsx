import { X , Menu } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { useEffect } from "react"
import scrollToSection from "../scrollToSection"

type NavbarProps = {
    menuOpen: boolean
    onMenuOpenChange: (isOpen: boolean) => void
}

const Navbar = ({ menuOpen, onMenuOpenChange }: NavbarProps) => {

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : ""

        return () => {
            document.body.style.overflow = ""
        }
    }, [menuOpen])

    const links = [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Experience", href: "#experience" },
        { label: "Contact", href: "#contact" },
    ]

  return (
    <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="fixed top-0 left-0 z-30 w-full border-b border-white/10 bg-background backdrop-blur-xl"
    >
        <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Main navigation">
            <motion.a
                href="#home"
                onClick={(event) => {
                    event.preventDefault()
                    scrollToSection("#home")
                }}
                whileHover={{ scale: 1.05 }}
                className="font-sans text-2xl font-bold tracking-widest"
            >
                S<span className="text-primary">Y</span>N
            </motion.a>

            <menu className="hidden items-center gap-1 md:flex" aria-label="Desktop menu">
                {links.map((link, index) => (
                    <motion.li
                        key={link.href}
                        initial={{ y: -12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.15 + index * 0.06, duration: 0.35 }}
                        className="list-none"
                    >
                        <a
                            href={link.href}
                            onClick={(event) => {
                                event.preventDefault()
                                onMenuOpenChange(false)
                                scrollToSection(link.href)
                            }}
                            className="group relative block px-3 py-2 text-sm font-bold text-body transition-colors duration-300 hover:text-primary"
                        >
                            {link.label}
                            <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-primary transition-all duration-300 group-hover:w-5" />
                        </a>
                    </motion.li>
                ))}
            </menu>

            <button
                onClick={() => onMenuOpenChange(true)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-heading transition-colors hover:border-primary/50 hover:text-primary md:hidden"
                aria-label="Open navigation"
                aria-expanded={menuOpen}
            >
                <Menu size={22} />
            </button>
        </nav>

        <AnimatePresence>
            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40 bg-[#050914]/25 md:hidden"
                    onClick={() => onMenuOpenChange(false)}
                >
                    <motion.menu
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.32, ease: "easeOut" }}
                        className="ml-auto flex h-full w-[82%] max-w-sm flex-col border-l border-white/10 bg-surface p-5 shadow-[-20px_0_50px_rgba(0,0,0,.55)]"
                        aria-label="Mobile menu"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mb-8 flex justify-end">
                            <button
                                onClick={() => onMenuOpenChange(false)}
                                className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-heading transition-colors hover:border-primary/50 hover:text-primary"
                                aria-label="Close navigation"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        {links.map((link, index) => (
                            <motion.li
                                key={link.href}
                                initial={{ x: 24, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.08 + index * 0.05 }}
                                className="list-none border-b border-white/5"
                            >
                                <a
                                    href={link.href}
                                    onClick={(event) => {
                                        event.preventDefault()
                                        onMenuOpenChange(false)
                                        scrollToSection(link.href)
                                    }}
                                    className="block py-4 text-lg font-bold text-heading transition-all duration-300 hover:translate-x-2 hover:text-primary"
                                >
                                    {link.label}
                                </a>
                            </motion.li>
                        ))}
                    </motion.menu>
                </motion.div>
            )}
        </AnimatePresence>
    </motion.header>
  )
}

export default Navbar