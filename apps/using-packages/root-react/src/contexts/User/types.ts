export type UserType = {
  id: number;
  name: string;
  email: string;
};

export type UserContextType = {
  user: UserType | undefined;
  setRandomUser: () => void;
};
