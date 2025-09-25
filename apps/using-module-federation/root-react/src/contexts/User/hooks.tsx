import { createContext, useContext } from 'react';

import { UserContextType } from './types';

export const UserContext = createContext({} as UserContextType);

export function useUser(): UserContextType {
  return useContext(UserContext);
}
