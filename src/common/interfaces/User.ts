export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  name?: string;
  photoURL?: string;
  createdAt?: Date;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
