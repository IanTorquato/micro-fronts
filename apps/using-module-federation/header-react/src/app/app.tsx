import { memo, useEffect, useState } from 'react';
import styles from './app.module.css';

const Header = memo(() => {
  const [userName, setUserName] = useState<string>('-');

  console.log('Header rendered');

  useEffect(() => {
    const handleUserNameChanged = (event: CustomEvent) => {
      setUserName(event.detail.userName);
    };

    // Listen for user name changed events
    window.addEventListener('userNameChanged', handleUserNameChanged as EventListener);

    return () => {
      window.removeEventListener('userNameChanged', handleUserNameChanged as EventListener);
    };
  }, []);

  return <header className={styles.header}>Header Package - Welcome {userName}</header>;
});

export default Header;
