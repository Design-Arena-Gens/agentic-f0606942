'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './ProcessSection.module.css'

const steps = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Confidential discovery session to understand your financial landscape, objectives, and constraints.',
    timeline: '30 minutes',
  },
  {
    number: '02',
    title: 'Portfolio Analysis',
    description: 'Comprehensive review of existing holdings, tax situation, and risk exposure with actionable insights.',
    timeline: '3-5 days',
  },
  {
    number: '03',
    title: 'Strategy Design',
    description: 'Bespoke wealth management strategy crafted by our investment committee and tax specialists.',
    timeline: '7-10 days',
  },
  {
    number: '04',
    title: 'Activation',
    description: 'Seamless onboarding with dedicated support. Your portfolio goes live with continuous monitoring.',
    timeline: '2-3 days',
  },
]

export default function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.subtitle}>THE ACCRUE FLOW PROCESS</p>
          <h2 className={styles.title}>From Inquiry to Execution</h2>
          <p className={styles.description}>
            A transparent, efficient onboarding designed to minimize friction
            <br />
            while maximizing due diligence and strategic alignment.
          </p>
        </motion.div>

        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={styles.step}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{
                duration: 0.8,
                delay: 0.2 + index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepContent}>
                <div className={styles.stepHeader}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <span className={styles.timeline}>{step.timeline}</span>
                </div>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className={styles.connector} />}
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.ctaText}>
            Ready to begin your wealth management journey?
          </p>
          <motion.button
            className={styles.ctaButton}
            whileHover={{ scale: 1.02, backgroundColor: '#ffffff' }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            Schedule Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
