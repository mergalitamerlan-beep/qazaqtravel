import { lazy } from 'react'
import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { ChatProvider } from '@/context/ChatContext'
import { HomePage } from '@/pages/HomePage'

// Ауыр кітапханалар (карта, графиктер) тек керек бетте жүктеледі.
const DestinationsPage = lazy(() => import('@/pages/DestinationsPage'))
const DestinationPage = lazy(() => import('@/pages/DestinationPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const SmartTravelPage = lazy(() => import('@/pages/SmartTravelPage'))
const GuidePage = lazy(() => import('@/pages/GuidePage'))
const VideoPage = lazy(() => import('@/pages/VideoPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ChatProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="destinations" element={<DestinationsPage />} />
            <Route path="destinations/:slug" element={<DestinationPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="smart-travel" element={<SmartTravelPage />} />
            <Route path="guide" element={<GuidePage />} />
            <Route path="video" element={<VideoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ChatProvider>
    </MotionConfig>
  )
}
