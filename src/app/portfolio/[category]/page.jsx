import Button from '@/components/button/Button';
import Image from 'next/image';
import React from 'react'
import styles from "./page.module.css"
const page = ({params}) => {
  console.log(params);
  return (
    <div class={styles.container}>
      <h1 className={styles.categoryTitle}>{params.category}</h1>
      <div className={styles.item}>
        <div className={styles.content}>
          <h1 className={styles.title}>Create Websites</h1>
          <p className={styles.description}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus atque, facilis tenetur sequi nulla labore suscipit. Laboriosam, doloremque praesentium! Sequi quas ab, ratione ut neque explicabo fugit consequatur quis a!</p>
          <Button text="See more" url="#"/>
        </div>
        <div className={styles.imgContainer}>
          <Image
          className={styles.img}
            src="/illustration.png"
            fill={true}
            alt=""
          />
        </div>
      </div>

      <div className={styles.item}>
        <div className={styles.content}>
          <h1 className={styles.title}>Dazzling Designs</h1>
          <p className={styles.description}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, aliquam animi? Earum tempore sed quis blanditiis nemo adipisci eligendi nisi exercitationem. Nihil, quae? Veritatis eaque necessitatibus beatae ex ipsam esse!</p>
          <Button text="See more" url="#"/>
        </div>
        <div className={styles.imgContainer}>
          <Image
          className={styles.img}
            src="/illustration.png"
            fill={true}
            alt=""
          />
        </div>
      </div>

      <div className={styles.item}>
        <div className={styles.content}>
          <h1 className={styles.title}>Testing Modules</h1>
          <p className={styles.description}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi alias odio quia ducimus nostrum aliquid distinctio, impedit qui atque, quidem vero voluptatum ab veritatis. Illum debitis pariatur repellendus similique inventore.</p>
          <Button text="See more" url="#"/>
        </div>
        <div className={styles.imgContainer}>
          <Image
          className={styles.img}
            src="/illustration.png"
            fill={true}
            alt=""
          />
        </div>
      </div>

    </div>
  )
}

export default page
