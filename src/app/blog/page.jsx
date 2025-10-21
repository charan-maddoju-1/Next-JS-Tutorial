import React from 'react'
import styles from "./page.module.css"
import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: "Next dev Blog Page,",
  description:"Have a look at our blogs here."
};

async function getData(){
  const res= await fetch("http://localhost:3000/api/posts",
    {cache:'no-store'}
  );
  if(!res.ok){
    throw new Error("failed to fetch data");
  }
  // console.log(res.json);
  return res.json();
}

const BlogPage = async () => {
  const data=await getData();
  // console.log(data);
  return (
    <div className={styles.mainContainer} >
      {data.map((blog)=>(
        <Link href={`/blog/${blog._id}`} className={styles.container} key={blog._id}>
          <div className={styles.imgContainer}>
            <Image 
              alt='/'
              src={blog.img}
              width={400}
              height={250}
              className={styles.image}
            />
          </div>
          <div className={styles.content}>
            <h1 className={styles.title}>{blog.title}</h1>
            <p className={styles.description}>{blog.body}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default BlogPage
