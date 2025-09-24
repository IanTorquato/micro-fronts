import { Footer } from '@micro-fronts/footer-react-package';
import { Header } from '@micro-fronts/header-react-package';

// Uncomment this line to use CSS modules
// import styles from './app.module.css';

export function App() {
  return (
    <div>
      <Header />

      <h1>
        <span> Hello there, </span>
        Welcome root-react-package 👋
      </h1>

      <Footer />
    </div>
  );
}

export default App;
