import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import styles from "./index.module.scss";

export default function Header({ count }: { count: number }) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <ShieldOutlinedIcon />
      </div>
      <div className={styles.text}>
        <h1>Abdullah Vault</h1>
        <p>{count} saved {count === 1 ? "password" : "passwords"}</p>
      </div>
    </header>
  );
}