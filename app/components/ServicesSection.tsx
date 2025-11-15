'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import styles from './ServicesSection.module.css'

const services = [
  {
    title: 'Portfolio Management',
    description: 'Algorithmic optimization paired with human oversight. Diversified strategies tailored to your risk profile and long-term objectives.',
    features: ['Dynamic Rebalancing', 'Tax-Loss Harvesting', 'ESG Integration', 'Quarterly Reviews'],
  },
  {
    title: 'Wealth Structuring',
    description: 'Sophisticated estate planning and multi-generational wealth transfer strategies designed for discretion and efficiency.',
    features: ['Trust Administration', 'Cross-Border Planning', 'Succession Planning', 'Philanthropic Vehicles'],
  },
  {
    title: 'Concierge Banking',
    description: 'White-glove financial services with dedicated relationship management. Access to exclusive opportunities and privileged terms.',
    features: ['Priority Access', 'Bespoke Credit Solutions', 'Currency Management', 'Art & Collectibles Finance'],
  },
]

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.subtitle}>COMPREHENSIVE SERVICES</p>
          <h2 className={styles.title}>Built for Complexity</h2>
          <p className={styles.description}>
            Our platform delivers institutional-grade wealth management
            <br />
            with the clarity and precision of modern technology.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={styles.service}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.8,
                delay: 0.2 + index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.number}>0{index + 1}</div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>

              <ul className={styles.features}>
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={styles.feature}>
                    <span className={styles.featureDot} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
