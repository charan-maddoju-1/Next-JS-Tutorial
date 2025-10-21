import React from 'react'
import styles from "./page.module.css"
import Image from 'next/image'
import Button from '@/components/button/Button'

export const metadata = {
  title: "Next dev",
  description: "A next Js tutorial project",
};

const About = () => {
  return (
    <div className={styles.container}>
      <div className={styles.imgContainer}>
        <Image 
          src="https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
          fill={true} 
          className={styles.img}
          alt=''
        />
        <div className={styles.imgText}>
          <h1 className={styles.imgTitle}>Digital storytellers</h1>
          <h2 className={styles.imgDescription}>Handcrafting award winning digiatal experiences</h2>
        </div>
      </div>
      <div className={styles.textContainer}>
        <div className={styles.item}>
          <h1 className={styles.title}>Who Are We?</h1>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ea obcaecati nemo culpa at sunt corporis aliquid quae autem impedit delectus, quos laboriosam ipsa laborum illum neque quo eaque blanditiis.
            <br/>
            <br/>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque perspiciatis, quidem sit fugiat eveniet, dolorem earum debitis illum velit laboriosam optio consequatur, explicabo culpa odio vel! Magni assumenda vero eum?
          </p>
        </div>
        <div className={styles.item}>
          <h1 className={styles.title}>What We Do?</h1>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ea obcaecati nemo culpa at sunt corporis aliquid quae autem impedit delectus, quos laboriosam ipsa laborum illum neque quo eaque blanditiis.
            <br/>
            <br/>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque perspiciatis, quidem sit fugiat eveniet, dolorem earum debitis illum velit laboriosam optio consequatur, explicabo culpa odio vel! Magni assumenda vero eum?
          </p>
          <Button url="/contact" text="Contact Us"/>
        </div>
      </div>
    </div>
  )
}

export default About
