import styles from './app.module.css';

type FooterProps = {
  userEmail: string;
};

export function Footer({ userEmail }: FooterProps) {
  return <footer className={styles.footer}>Footer Package - User: {userEmail}</footer>;
}

export default Footer;
