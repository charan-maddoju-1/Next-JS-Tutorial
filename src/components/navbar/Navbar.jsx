'use client'
import Link from 'next/link'
import React from 'react'
//when we need user interactions we need  to use client side rendering using the 'use client' keyword and It should be the in the first line of the file. If 'use client' is not used and the user interactions are included then error will be raised in the browser.
import styles from "./navbar.module.css"
// console.log("By default the pages in Next JS are server side rendered so it wont appear in browsers console");
// console.log("When \'use client\' directive is used in this page then it will appear in browsers console. ")
import DarkModeToggle from '../darkMode/DarkModeToggle'
import { signOut, useSession } from 'next-auth/react'

const links=[
    {
      id:1,
      title:"Home",
      url:"/"
    },
    {
      id:2,
      title:"Portfolio",
      url:"/portfolio"
    },
    {
      id:4,
      title:"About",
      url:"/about"
    },
    {
      id:3,
      title:"Blog",
      url:"/blog"
    },
    {
      id:5,
      title:"Contact",
      url:"/contact"
    },
    {
      id:6,
      title:"Dashboard",
      url:"/dashboard"
    }
  ]
const Navbar = () => {
  const session=useSession();
  console.log(session);
  
  return (
    <div className={styles.container}>
      <Link href="/" className={styles.logo}>NextLink</Link>
      <div className={styles.links}>
        <DarkModeToggle/>
        {links.map((link)=>(
          <Link key={link.id} href={link.url}>{link.title}</Link>
        ))}
        {session.status==="authenticated"&&(<button className={styles.logout} onClick={signOut}>Logout</button>)
      }
      </div>
    </div>
  )
}

export default Navbar
