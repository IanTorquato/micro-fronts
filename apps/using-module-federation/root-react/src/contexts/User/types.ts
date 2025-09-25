export type UserType = {
  id: number;
  name: string;
  email: string;
};

export type UserContextType = {
  user: UserType | undefined;
  setRandomUser: () => void;
  setRandomUserEmail: () => void;
  setRandomUserName: () => void;
};

// Custom events types
export interface UserNameChangedEvent extends CustomEvent {
  detail: {
    userName: string;
  };
}

export interface UserEmailChangedEvent extends CustomEvent {
  detail: {
    userEmail: string;
  };
}
