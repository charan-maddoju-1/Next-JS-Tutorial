import React from 'react'
import styles from "./page.module.css"
import Image from 'next/image'
import Link from 'next/link'

const BlogPage = () => {
  return (
    <div className={styles.mainContainer} >
      <Link href="/blog/testId" className={styles.container}>
        <div className={styles.imgContainer}>
          <Image 
            alt='/'
            src='/hero.png'
            width={400}
            height={250}
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h1 className={styles.title}>Testing Modules</h1>
          <p className={styles.description}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi alias odio quia ducimus nostrum aliquid distinctio, impedit qui atque, quidem vero voluptatum ab veritatis. Illum debitis pariatur repellendus similique inventore.</p>
        </div>
      </Link>
      <Link href="/blog/testId" className={styles.container}>
        <div className={styles.imgContainer}>
          <Image 
            alt='/'
            src='/hero.png'
            width={400}
            height={250}
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h1 className={styles.title}>Testing Modules</h1>
          <p className={styles.description}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi alias odio quia ducimus nostrum aliquid distinctio, impedit qui atque, quidem vero voluptatum ab veritatis. Illum debitis pariatur repellendus similique inventore.</p>
        </div>
      </Link>
      <Link href="/blog/testId" className={styles.container}>
        <div className={styles.imgContainer}>
          <Image 
            alt='/'
            src='/hero.png'
            width={400}
            height={250}
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h1 className={styles.title}>Testing Modules</h1>
          <p className={styles.description}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi alias odio quia ducimus nostrum aliquid distinctio, impedit qui atque, quidem vero voluptatum ab veritatis. Illum debitis pariatur repellendus similique inventore.</p>
        </div>
      </Link>
    </div>
  )
}

export default BlogPage
