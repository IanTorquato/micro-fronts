import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import { UserProvider } from './contexts/User';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <UserProvider>
    <App />
  </UserProvider>
);
