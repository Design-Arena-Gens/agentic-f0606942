'use client'

import { motion } from 'framer-motion'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer id="about" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMain}>ACCRUE</span>
              <span className={styles.logoSub}>FLOW</span>
            </div>
            <p className={styles.tagline}>
              Digital Private Banking for the Modern Era
            </p>
            <p className={styles.copyright}>
              © 2025 Accrue Flow. All rights reserved.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Services</h4>
              <ul className={styles.list}>
                <li><a href="#services" className={styles.link}>Portfolio Management</a></li>
                <li><a href="#services" className={styles.link}>Wealth Structuring</a></li>
                <li><a href="#services" className={styles.link}>Concierge Banking</a></li>
                <li><a href="#services" className={styles.link}>Tax Optimization</a></li>
              </ul>
            </div>

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Company</h4>
              <ul className={styles.list}>
                <li><a href="#about" className={styles.link}>About Us</a></li>
                <li><a href="#about" className={styles.link}>Leadership</a></li>
                <li><a href="#about" className={styles.link}>Careers</a></li>
                <li><a href="#about" className={styles.link}>Press</a></li>
              </ul>
            </div>

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Resources</h4>
              <ul className={styles.list}>
                <li><a href="#about" className={styles.link}>Documentation</a></li>
                <li><a href="#about" className={styles.link}>Insights</a></li>
                <li><a href="#about" className={styles.link}>Security</a></li>
                <li><a href="#about" className={styles.link}>Compliance</a></li>
              </ul>
            </div>

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Legal</h4>
              <ul className={styles.list}>
                <li><a href="#about" className={styles.link}>Privacy Policy</a></li>
                <li><a href="#about" className={styles.link}>Terms of Service</a></li>
                <li><a href="#about" className={styles.link}>Disclosures</a></li>
                <li><a href="#about" className={styles.link}>Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p className={styles.disclaimer}>
            Investment advisory services offered through Accrue Flow, LLC, a registered investment adviser.
            Registration does not imply a certain level of skill or training. All investments involve risk,
            including loss of principal. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  )
}
