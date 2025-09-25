import { ReactNode, useEffect, useMemo, useState } from 'react';

import { UserContext } from './hooks';
import { UserContextType, UserType } from './types';

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserType>();

  const setRandomUser = () => {
    const randomId = Math.floor(Math.random() * 10000);

    setUser({ id: randomId, name: `User ${randomId}`, email: `user${randomId}@example.com` });
  };

  useEffect(() => {
    setRandomUser();
  }, []);

  const userProviderValue = useMemo<UserContextType>(() => ({ user, setRandomUser }), [user]);

  return <UserContext.Provider value={userProviderValue}>{children}</UserContext.Provider>;
}
