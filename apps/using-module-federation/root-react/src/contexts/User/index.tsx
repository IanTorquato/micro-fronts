import { ReactNode, useEffect, useMemo, useState } from 'react';

import { USER_EVENTS } from './events';
import { UserContext } from './hooks';
import { UserContextType, UserType } from './types';

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserType>();

  const setRandomUser = () => {
    const randomId = Math.floor(Math.random() * 10000);
    const newUser = { id: randomId, name: `User ${randomId}`, email: `user${randomId}@example.com` };

    setUser(newUser);
  };

  const setRandomUserEmail = () => {
    if (!user) return;

    const randomId = Math.floor(Math.random() * 10000);
    const newUser = { ...user, email: `user${randomId}@example.com` };
    setUser(newUser);
  };

  const setRandomUserName = () => {
    if (!user) return;

    const randomId = Math.floor(Math.random() * 10000);
    const newUser = { ...user, name: `User ${randomId}` };
    setUser(newUser);
  };

  useEffect(() => {
    if (user) {
      // Dispatch user email changed event
      const userEmailEvent = new CustomEvent(USER_EVENTS.USER_EMAIL_CHANGED, {
        detail: { userEmail: user.email },
        bubbles: true,
      });

      window.dispatchEvent(userEmailEvent);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  useEffect(() => {
    if (user) {
      // Dispatch user name changed event
      const userNameEvent = new CustomEvent(USER_EVENTS.USER_NAME_CHANGED, {
        detail: { userName: user.name },
        bubbles: true,
      });
      window.dispatchEvent(userNameEvent);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.name]);

  useEffect(() => {
    setTimeout(() => setRandomUser(), 100);
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const userProviderValue = useMemo<UserContextType>(() => ({ user, setRandomUser, setRandomUserEmail, setRandomUserName }), [user]);

  return <UserContext.Provider value={userProviderValue}>{children}</UserContext.Provider>;
}
