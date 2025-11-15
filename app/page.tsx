'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Hero3D from './components/Hero3D'
import Navigation from './components/Navigation'
import TrustMetrics from './components/TrustMetrics'
import ServicesSection from './components/ServicesSection'
import SecuritySection from './components/SecuritySection'
import ProcessSection from './components/ProcessSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <Navigation />

      <motion.div
        style={{ opacity, scale }}
        className="hero-container"
      >
        <Hero3D />
      </motion.div>

      <TrustMetrics />
      <ServicesSection />
      <SecuritySection />
      <ProcessSection />
      <CTASection />
      <Footer />
    </div>
  )
}
