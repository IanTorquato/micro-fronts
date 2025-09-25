import styles from './app.module.css';

type HeaderProps = {
  userName: string;
};

export function Header({ userName }: HeaderProps) {
  return <header className={styles.header}>Header Package - Welcome {userName}</header>;
}

export default Header;
