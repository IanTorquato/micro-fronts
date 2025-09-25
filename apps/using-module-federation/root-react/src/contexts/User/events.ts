// Event names constants
export const USER_EVENTS = {
  USER_NAME_CHANGED: 'userNameChanged',
  USER_EMAIL_CHANGED: 'userEmailChanged',
} as const;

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
