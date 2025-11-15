'use client'

import { motion, useScroll } from 'framer-motion'
import { useState, useEffect } from 'react'
import styles from './Navigation.module.css'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 100)
    })
  }, [scrollY])

  return (
    <motion.nav
      className={styles.nav}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: isScrolled ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
      }}
    >
      <div className={styles.container}>
        <motion.div
          className={styles.logo}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <span className={styles.logoMain}>ACCRUE</span>
          <span className={styles.logoSub}>FLOW</span>
        </motion.div>

        <div className={styles.menu}>
          <a href="#services" className={styles.link}>Services</a>
          <a href="#security" className={styles.link}>Security</a>
          <a href="#process" className={styles.link}>Process</a>
          <a href="#about" className={styles.link}>About</a>
        </div>

        <motion.button
          className={styles.cta}
          whileHover={{ scale: 1.02, backgroundColor: '#ffffff' }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
          Begin Engagement
        </motion.button>
      </div>
    </motion.nav>
  )
}
