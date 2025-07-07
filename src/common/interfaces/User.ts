export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  name?: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
