import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { navigation } from '@/config/site'
import { Logo } from './Logo'

export function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className={`transition-colors duration-500 ${solid ? 'bg-ink/92 shadow-soft backdrop-blur-xl' : 'bg-transparent'} text-white`}>
        <div className="shell flex h-20 items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Негізгі мәзір" className="hidden items-center gap-1 lg:flex">
            {navigation.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'} className="relative rounded-full px-4 py-2.5 text-[0.95rem] font-medium">
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/18" transition={{ type: 'spring', bounce: 0.18, duration: 0.55 }} />
                    )}
                    <span className={`relative transition-colors ${isActive ? 'text-lime' : 'hover:text-lime'}`}>{label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto hidden sm:block lg:ml-0 lg:max-xl:hidden">
            <Button to="/destinations" variant="lime" className="h-11!">Explore Kazakhstan</Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Мәзірді жабу' : 'Мәзірді ашу'}
            className="grid size-11 place-items-center rounded-full bg-white/15 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Мобильді мәзір"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-b-card bg-ink text-white shadow-lift lg:hidden"
          >
            <div className="shell flex flex-col gap-1 pt-2 pb-7">
              {navigation.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `rounded-2xl px-4 py-3.5 text-xl font-semibold ${isActive ? 'bg-white/12 text-lime' : ''}`}>
                  {label}
                </NavLink>
              ))}
              <Button to="/destinations" variant="lime" className="mt-4">Explore Kazakhstan</Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
