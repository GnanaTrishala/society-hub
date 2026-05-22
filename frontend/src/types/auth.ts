export type UserRole = "resident" | "admin" | "maintenance" | "security";

export interface User {
  id: number;
  full_name: string;
  email: string;
  role: UserRole;
  apartment_number: string | null;
  building_name: string | null;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
  role: UserRole;
  apartment_number?: string;
  building_name?: string;
}

export interface ApiError {
  detail: string | { msg: string; type: string }[];
}
