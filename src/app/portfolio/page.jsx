import React from 'react'
import styles from "./page.module.css"
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: "Next dev Portfolio",
  description: "See Our Portfolio.We are excited to share with you.",
};

const Portfolio = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.subtitle}>Choose a gallery</h2>
      <div className={styles.itemsContainer}>
        <Link href="portfolio/illustrations" className={styles.item}>
          <span className={styles.categoryTitle}>Illustrations</span>
        </Link >
        <Link href="portfolio/websites" className={styles.item}>
          <span className={styles.categoryTitle}>Websites</span>
        </Link>
        <Link href="portfolio/applications" className={styles.item}>
          <span className={styles.categoryTitle}>Applications</span>
        </Link>
      </div>
    </div>
  )
}

export default Portfolio