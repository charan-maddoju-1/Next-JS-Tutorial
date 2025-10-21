import React from 'react'
import styles from "./page.module.css"
import Image from 'next/image'
import Button from '@/components/button/Button'

export const metadata = {
  title: "Next dev Contact",
  description: "Contact us anytime. We are there for you",
};

const Contact = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Let's Keep in Touch
      </h1>
      <div className={styles.cardContainer}>
        <Image className={styles.contactImg} src="/contact.png" width={350} height={350} alt="contact image"/>
        <div className={styles.contactCard}>
          <input type="text" placeholder="name" className={styles.userInput} />
          <input type="text" placeholder="email" className={styles.userInput} />
          <textarea type="text" placeholder="message" className={styles.userMessage}/>
          <Button url="/send" text="Send Message"/>
        </div>
      </div>
    </div>
  )
}

export default Contact
