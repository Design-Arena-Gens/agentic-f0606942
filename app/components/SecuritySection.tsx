'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './SecuritySection.module.css'

const securityFeatures = [
  {
    icon: '🔐',
    title: 'Bank-Grade Encryption',
    description: 'AES-256 encryption with multi-layer security protocols. Your data is protected at rest and in transit.',
  },
  {
    icon: '🛡️',
    title: 'SOC 2 Type II Certified',
    description: 'Independently audited and certified for security, availability, and confidentiality standards.',
  },
  {
    icon: '🔒',
    title: 'Multi-Factor Authentication',
    description: 'Biometric verification and hardware security keys. Institutional-grade access controls.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Monitoring',
    description: '24/7 threat detection and automated response systems. Proactive security intelligence.',
  },
  {
    icon: '💎',
    title: 'Cold Storage',
    description: 'Majority of assets secured in offline, geographically distributed cold storage vaults.',
  },
  {
    icon: '🎯',
    title: 'Insurance Coverage',
    description: 'Comprehensive coverage through Lloyd\'s of London and contingent insurance providers.',
  },
]

export default function SecuritySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="security" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.subtitle}>SECURITY FIRST</p>
          <h2 className={styles.title}>Military-Grade Protection</h2>
          <p className={styles.description}>
            Security isn't a feature—it's our foundation.
            <br />
            Every layer of our infrastructure is designed to protect your wealth.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              className={styles.feature}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{feature.icon}</span>
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.certification}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.certBadge}>
            <p className={styles.certTitle}>REGULATED & COMPLIANT</p>
            <p className={styles.certDescription}>
              Registered with FinCEN • SEC-Qualified Custodian • FINRA Member
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
