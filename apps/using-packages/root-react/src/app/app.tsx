import { Footer } from '@micro-fronts/footer-react-package';
import { Header } from '@micro-fronts/header-react-package';

import styles from './app.module.css';

export function App() {
  return (
    <div>
      <Header />

      <main className={styles['main-content']}>Root Package</main>

      <Footer />
    </div>
  );
}

export default App;
