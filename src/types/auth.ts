export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  profileImage?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user: AuthUser;
}