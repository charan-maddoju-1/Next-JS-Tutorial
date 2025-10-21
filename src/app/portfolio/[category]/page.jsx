import Button from '@/components/button/Button';
import Image from 'next/image';
import React from 'react'
import styles from "./page.module.css"
import { notFound } from 'next/navigation';
import { items } from './data';

const getData=(cat)=>{
  const data=items[cat]
  if(data){
    return data;
  }
  return notFound
}


export async function generateMetadata({params}) {
  const slug = (await params).slug
  // fetch post information
  const post =await getData(params.id)
  return {
    title: post.title,
    description: post.desc,
  }
}

const page = ({params}) => {
  console.log(params);
  const data=getData(params.category);
  
  return (
    <div class={styles.container} >
      <h1 className={styles.categoryTitle}>{params.category}</h1>
      {data.map((item)=>(
        <div className={styles.item} key={item.id}>
          <div className={styles.content}>
            <h1 className={styles.title}>{item.title}</h1>
            <p className={styles.description}>{item.desc}</p>
            <Button text="See more" url="#"/>
          </div>
          <div className={styles.imgContainer}>
            <Image
            className={styles.img}
              src={item.image}
              fill={true}
              alt=""
            />
          </div>
         </div> 
        ))
        }
    </div>
  )
}

export default page;
