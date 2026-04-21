import { Link, Package2 } from "lucide-react";
import styles from "./Sidebar.module.scss";

export  function Sidebar() {
  return (
    <div className={styles.container}>
        <div className={styles.content}>
            <div className={styles.header}>
                <Link href="/" className={styles.nameApp}>
                    <Package2 className={styles.iconApp} />
                    <span>Manager Stock</span>
                </Link>
            </div>
        </div>
    </div>
  )
}
