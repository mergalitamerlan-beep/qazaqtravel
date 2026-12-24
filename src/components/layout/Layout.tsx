import { Suspense, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useOutlet } from 'react-router-dom'
import { ChatWidget } from '@/components/chat/ChatWidget'
import { MusicPlayer } from '@/components/media/MusicPlayer'
import { Footer } from './Footer'
import { Header } from './Header'

function PageLoader() {
  return (
    <div className="grid min-h-dvh place-items-center bg-ink" role="status" aria-label="Бет жүктелуде">
      <span className="size-10 animate-spin rounded-full border-3 border-white/20 border-t-lime" />
    </div>
  )
}

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-lime px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4">Негізгі мазмұнға өту</a>
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <main id="main">
            <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
          </main>
        </motion.div>
      </AnimatePresence>
      <Footer />
      <MusicPlayer />
      {location.pathname !== '/guide' && <ChatWidget />}
    </>
  )
}
