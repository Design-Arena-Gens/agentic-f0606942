'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './TrustMetrics.module.css'

const metrics = [
  { value: '$2.4B', label: 'Assets Under Management', suffix: '+' },
  { value: '256', label: 'High-Net-Worth Clients', suffix: '' },
  { value: '99.97%', label: 'Uptime Guarantee', suffix: '' },
  { value: '24/7', label: 'Concierge Support', suffix: '' },
]

export default function TrustMetrics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.grid}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              className={styles.metric}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.value}>
                {metric.value}
                {metric.suffix && <span className={styles.suffix}>{metric.suffix}</span>}
              </div>
              <div className={styles.label}>{metric.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
