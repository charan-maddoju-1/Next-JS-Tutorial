import React from 'react'
import styles from "./page.module.css"
import Link from 'next/link'
import Image from 'next/image'
const BlogPost = () => {
  return (
    <div className={styles.container}>
      <div className={styles.topSection}>
        <div className={styles.topContent}>
          <h1 className={styles.blogTitle}>
            Blog1
          </h1>
          <p className={styles.info}>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo hic fugiat repudiandae molestias a inventore sint, tempora, dicta nisi accusamus reiciendis doloribus? Aliquid dolore rem temporibus a dicta aut! Delectus?
          </p>
          <div className={styles.blogOwner}>
            <div className={styles.ownerImgContainer}>
              <Image
               src="/1.png"
               alt="/"
               className={styles.ownerImg}
               fill={true} />
            </div>
            <p className={styles.ownerName}>Bunny</p>
          </div>
        </div>
        <div className={styles.blogImgContainer}>
          <Image
          src="/2.png"
          className={styles.blogImg}
          fill={true}
          alt="/"
          />
        </div>
      </div>
      <div className={styles.bottomSection}>
        <p className={styles.blogDescription}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempore assumenda soluta illum laudantium dolorum tempora reiciendis. Repudiandae, porro magni dolorum animi corporis, eius voluptate, nemo unde dolorem labore reprehenderit magnam?. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Blanditiis rem exercitationem explicabo, alias architecto aspernatur consectetur quas animi vitae iste. Hic, officia culpa. Dolores quaerat voluptate modi, tempore ratione veritatis?
          <br/>
          <br/>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse ducimus tenetur quas corporis possimus. Cupiditate quia quae, quas et tenetur autem ex voluptas enim facere a quos recusandae, quam vero.
          <br/>
          <br/>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto, dolorum vitae tempore sequi sed a provident. Harum exercitationem laborum mollitia, quo voluptate possimus voluptas. At nobis ea neque culpa doloremque!
        </p>
      </div>
    </div>
  )
}

export default BlogPost
