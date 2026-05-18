export interface User {
  id: string;
  email: string;
  nickname?: string;
  avatar?: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SendCodeParams {
  email: string;
  purpose: 'register' | 'login';
}

export interface RegisterParams {
  email: string;
  code: string;
  nickname?: string;
}

export interface LoginParams {
  email: string;
  code: string;
}
