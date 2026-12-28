import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { PeriyarHeader } from './components/PeriyarHeader'
import { PeriyarFooter } from './components/PeriyarFooter'
import { PageCurtain } from './components/PageCurtain'
import { useLondonTime } from './hooks/useLondonTime'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { HomePage } from './pages/HomePage'
import { MenuPage } from './pages/MenuPage'
import { StoryPage } from './pages/StoryPage'
import { PrivateDiningPage } from './pages/PrivateDiningPage'
import { VisitPage } from './pages/VisitPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useSmoothScroll()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

function PageWithChrome({ children }: { children: ReactNode }) {
  const london = useLondonTime()
  return (
    <>
      <PeriyarHeader />
      {children}
      <PeriyarFooter
        timeStr={london.timeShort}
        isOpen={london.isOpen}
        statusText={london.statusLabel}
        progressPct={london.progressPercent}
      />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PageCurtain />
        <ScrollManager />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route
            path="/private-dining"
            element={
              <PageWithChrome>
                <PrivateDiningPage />
              </PageWithChrome>
            }
          />
          <Route
            path="/visit"
            element={
              <PageWithChrome>
                <VisitPage />
              </PageWithChrome>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
