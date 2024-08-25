import { Suspense } from "react";
import styles from "./preloader.module.scss";

export default function Preloader() {
  return (
    <Suspense fallback={<Preloader />}>
      <div className={styles.preloader}>
        <h1>Loading...</h1>
      </div>
    </Suspense>
  );
}
