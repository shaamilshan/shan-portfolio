import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import DotGrid from './components/DotGrid'
import Cursor from './components/Cursor'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    // reducedMotion="user": no movement for people who turn on reduced motion in their OS
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="label-mono sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-sun focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <DotGrid />
      <Cursor />
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  )
}
