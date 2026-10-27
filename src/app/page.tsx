import styles from "./page.module.css";
import { PhoneFrame } from "./phone-frame";

export default function Home() {
  return (
    <main className={styles.page}>
      <PhoneFrame />
    </main>
  );
}
