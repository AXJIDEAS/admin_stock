import { SignIn } from "@clerk/nextjs"
import styles from './login.module.scss';

export function login() {
  return (
    <div className={styles.container}>
        <SignIn appearance={{elements: {footer: {display: 'none'} } }} routing="hash" />
    </div>
  )
}
