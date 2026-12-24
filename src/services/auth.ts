import { jwtPost, wpPostNoAuth, navcciGet, navcciPost, navcciDelete } from './api';
import type { JwtAuthResponse, WcCustomer } from '../types/woocommerce';

const JWT_TOKEN_KEY = 'navcci-jwt';
const JWT_USER_KEY = 'navcci-user';

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  username: string;
}

export function getStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(JWT_USER_KEY) || sessionStorage.getItem(JWT_USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getStoredToken(): string | null {
  return localStorage.getItem(JWT_TOKEN_KEY) || sessionStorage.getItem(JWT_TOKEN_KEY);
}

export function setAuth(token: string, user: AuthUser, remember = false) {
  const storage = remember ? localStorage : sessionStorage;
  const otherStorage = remember ? sessionStorage : localStorage;
  otherStorage.removeItem(JWT_TOKEN_KEY);
  otherStorage.removeItem(JWT_USER_KEY);
  storage.setItem(JWT_TOKEN_KEY, token);
  storage.setItem(JWT_USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(JWT_TOKEN_KEY);
  localStorage.removeItem(JWT_USER_KEY);
  sessionStorage.removeItem(JWT_TOKEN_KEY);
  sessionStorage.removeItem(JWT_USER_KEY);
}

export function isLoggedIn(): boolean {
  return !!getStoredToken();
}

export async function loginUser(email: string, password: string, remember = false): Promise<AuthUser> {
  const res = await jwtPost<JwtAuthResponse>('/token', { username: email, password });
  const user: AuthUser = {
    id: 0,
    email: res.user_email,
    name: res.user_display_name,
    username: res.user_nicename,
  };
  setAuth(res.token, user, remember);
  return user;
}

export async function registerUser(data: {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}): Promise<AuthUser> {
  const res = await wpPostNoAuth<{ id: number; username: string; email: string; name: string }>('/users', {
    username: data.username,
    email: data.email,
    password: data.password,
    first_name: data.first_name || '',
    last_name: data.last_name || '',
  });

  const user: AuthUser = {
    id: res.id,
    email: res.email,
    name: res.name || data.first_name || data.username,
    username: res.username,
  };
  return user;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const token = getStoredToken();
  if (!token) return null;
  try {
    const me = await navcciGet<{ id: number; name: string; email: string; username: string }>('/auth/me');
    const user: AuthUser = {
      id: me.id,
      email: me.email,
      name: me.name,
      username: me.username,
    };
    const storage = localStorage.getItem(JWT_TOKEN_KEY) ? localStorage : sessionStorage;
    storage.setItem(JWT_USER_KEY, JSON.stringify(user));
    return user;
  } catch {
    clearAuth();
    return null;
  }
}

export async function logoutUser() {
  clearAuth();
}

export async function updateAccount(data: { name: string; email: string; phone?: string }) {
  const user = await navcciPost<AuthUser>('/account', data);
  const storage = localStorage.getItem(JWT_TOKEN_KEY) ? localStorage : sessionStorage;
  storage.setItem(JWT_USER_KEY, JSON.stringify(user));
  return user;
}

export async function deleteAccount() {
  await navcciDelete('/account');
  clearAuth();
}
