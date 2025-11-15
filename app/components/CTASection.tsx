'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './CTASection.module.css'

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            JOIN THE FUTURE OF WEALTH MANAGEMENT
          </motion.p>

          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Experience the Difference
          </motion.h2>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Institutional expertise. Modern clarity. Uncompromising security.
            <br />
            This is wealth management without compromise.
          </motion.p>

          <motion.div
            className={styles.cta}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.button
              className={styles.primaryButton}
              whileHover={{ scale: 1.02, backgroundColor: '#ffffff' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Initiate Engagement
            </motion.button>

            <motion.button
              className={styles.secondaryButton}
              whileHover={{ scale: 1.02, borderColor: '#ffffff', color: '#ffffff' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Request Information
            </motion.button>
          </motion.div>

          <motion.p
            className={styles.disclaimer}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Minimum investment requirement: $500,000
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
