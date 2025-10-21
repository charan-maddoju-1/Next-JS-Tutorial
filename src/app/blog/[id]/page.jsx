import React from 'react'
import styles from "./page.module.css"
import Link from 'next/link'
import Image from 'next/image'
// import { useParams } from 'next/navigation'

async function getData(id){
  const res= await fetch(`http://localhost:3000/api/posts/${id}`,
    {cache:'no-store'}
  );
  if(!res.ok){
    throw new Error("failed to fetch data");
  }
  // console.log(res.json);
  return res.json();
}

export async function generateMetadata({params}) {
  // fetch post information
  const post = await getData(params.id);
 
  return {
    title: post.title,
    description: post.desc,
  }
}


const BlogPost =async ({params}) => {
  console.log(params.id);
  const data=await getData(params.id);
  return (
    <div className={styles.container}>
      <div className={styles.topSection}>
        <div className={styles.topContent}>
          <h1 className={styles.blogTitle}>
            {data.title}
          </h1>
          <p className={styles.info}>
            {data.desc}
          </p>
          <div className={styles.blogOwner}>
            <div className={styles.ownerImgContainer}>
              <Image
               src={data.img}
               alt="/"
               className={styles.ownerImg}
               fill={true} />
            </div>
            <p className={styles.ownerName}>Bunny</p>
          </div>
        </div>
        <div className={styles.blogImgContainer}>
          <Image
          src={data.img}
          className={styles.blogImg}
          fill={true}
          alt="/"
          />
        </div>
      </div>
      <div className={styles.bottomSection}>
        <p className={styles.blogDescription}>
          {data.content}
        </p>
      </div>
    </div>
  )
}

export default BlogPost
