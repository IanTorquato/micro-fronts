import { lazy, Suspense } from 'react';
import { useUser } from '../contexts/User/hooks';
import styles from './app.module.css';

const Header = lazy(() => import('header/Header'));
const Footer = lazy(() => import('footer/Footer'));

export function App() {
  const { setRandomUserEmail, setRandomUserName, user, setRandomUser } = useUser();

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Header />
      </Suspense>

      <main className={styles['main-content']}>
        Root Package
        <button type="button" onClick={setRandomUser}>
          Change User - ID {user?.id}
        </button>
        <button type="button" onClick={setRandomUserName}>
          Change User Name - {user?.name}
        </button>
        <button type="button" onClick={setRandomUserEmail}>
          Change User Email - {user?.email}
        </button>
      </main>

      <Suspense fallback={<div>Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
