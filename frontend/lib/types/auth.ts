export interface User {
  id: number;
  name: string | null;
  email: string;
  role: 'USER' | 'SUPER_ADMIN';
}

export interface CurrentUser extends User {
  isActive: boolean;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}

export interface CurrentUserResponse {
  success: boolean;
  user: CurrentUser;
}