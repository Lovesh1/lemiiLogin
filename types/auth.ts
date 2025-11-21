export interface User {
  id: string;
  email: string;
  username?: string;
  createdAt: Date;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export interface OTPData {
  email: string;
  otp: string;
  expiresAt: Date;
}