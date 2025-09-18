
import React from 'react'
import styles from "./footer.module.css"
import Image from 'next/image'
const Footer = () => {
  return (
    <div className={styles.container}>
      <div>@2025 NextLearn. All rights reserved</div>
      <div className={styles.social}>
      {/* <div className={styles.imgContainer}> */}
        <Image src="/1.png" width={15} height={15} alt="facebook"/> {/*fill={true}*/}
      {/* </div> */}
        <Image src="/2.png" width={15} height={15} alt="insta"/>
        <Image src="/3.png" width={15} height={15} alt="twitter"/>
        <Image src="/4.png" width={15} height={15} alt="youtube"/>
      </div>
    </div>
  )
}

export default Footer
