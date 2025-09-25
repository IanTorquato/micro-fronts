import { Footer } from '@micro-fronts/footer-react-package';
import { Header } from '@micro-fronts/header-react-package';

import { useUser } from '../contexts/User/hooks';
import styles from './app.module.css';

export function App() {
  const { user, setRandomUser } = useUser();

  return (
    <div>
      <Header userName={user?.name || '-'} />

      <main className={styles['main-content']}>
        Root Package
        <button type="button" onClick={setRandomUser}>
          Change User - ID {user?.id}
        </button>
      </main>

      <Footer userEmail={user?.email || '-'} />
    </div>
  );
}

export default App;
