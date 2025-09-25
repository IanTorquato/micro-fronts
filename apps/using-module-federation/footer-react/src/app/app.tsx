import { memo, useEffect, useState } from 'react';
import styles from './app.module.css';

const Footer = memo(() => {
  const [userEmail, setUserEmail] = useState<string>('-');

  console.log('Footer rendered');

  useEffect(() => {
    const handleUserEmailChanged = (event: CustomEvent) => {
      setUserEmail(event.detail.userEmail);
    };

    // Listen for user email changed events
    window.addEventListener('userEmailChanged', handleUserEmailChanged as EventListener);

    return () => {
      window.removeEventListener('userEmailChanged', handleUserEmailChanged as EventListener);
    };
  }, []);

  return <footer className={styles.footer}>Footer Package - User: {userEmail}</footer>;
});

export default Footer;
