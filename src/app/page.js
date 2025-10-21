import Image from "next/image";
import styles from "./page.module.css";
// import Hero from 'public/hero.png'
import Button from "@/components/button/Button";

export const metadata = {
  title: "Next dev",
  description: "See Our Portfolio.We are excited to share with you.",
};

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <h1 className={styles.title}>Better design for your digital products.</h1>
        <p className={styles.description}>
          Turning your idea into realiy. We bring together the teams from the global industry.
        </p>
        <Button url="/portfolio" text="See our Works"/>
      </div>
      <div className={styles.item}>
        <Image  className={styles.image} src='/hero.png' width={350} height={350} alt="Home page"/>
      </div>
    </div>
  );
}
