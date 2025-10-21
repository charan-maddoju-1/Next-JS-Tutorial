'use client'

// import React, { useEffect, useState } from 'react'
import styles from "./page.module.css"
import { signIn, useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from "next/link"
import { useEffect } from "react"

const Login = () => {
  const session = useSession();
  const router = useRouter();
  // const params = useSearchParams();
  // const [error, setError] = useState("");
  // const [success, setSuccess] = useState("");

  // useEffect(() => {
  //   setError(params.get("error"));
  //   setSuccess(params.get("success"));
  // }, [params]);
  useEffect(()=>{
    if (session.status === "authenticated") {
      router?.push("/dashboard");
    }
  },[session.status,router]);

  if (session.status === "loading") {
    return <p>Loading...</p>;
  }

  const handleSubmit=async (e)=>{
    e.preventDefault();
    const email=e.target[0].value;
    const password=e.target[1].value;
    
    signIn("credentials",
      {
        email,
        password,
        redirect: false,
      });
  }


  return (
    <div className={styles.container}>
      {/* <h1 className={styles.title}>{success ? success : "Welcome Back"}</h1>
      <h2 className={styles.subtitle}>Please sign in to see the dashboard.</h2> */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <input 
          type="email"
          placeholder="email"
          className={styles.input}
          required
        />
        <input 
          type="password"
          placeholder="password"
          className={styles.input}
          required
        />
        <button className={styles.button}>Login</button>
        {/* {error && error} */}
      </form>
      <button className={styles.googleBtn} onClick={()=>{signIn("google")}}>Login With Google accout</button>
      <span className={styles.or}>- OR -</span>
      <Link className={styles.link} href="/dashboard/register">
        Create new account
      </Link>
    </div>
  )
}

export default Login
