export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface User {
  userId: string;
  userName: string;
}

export interface TokenPayload {
  aud: string;
  exp: number;
  email: string;
  username: string;
  userId: string;
  iss: string;
  id: string;
}
