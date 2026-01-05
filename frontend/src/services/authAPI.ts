import { apiRequest, setAuthToken, removeAuthToken } from './api';
import type { LoginRequest, SignupRequest, AuthResponse } from '../types';

/**
 * Sign up a new user
 */
export const signup = async (data: SignupRequest): Promise<AuthResponse> => {
  const response = await apiRequest<AuthResponse>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  // Save token to localStorage
  setAuthToken(response.token);

  return response;
};

/**
 * Login an existing user
 */
export const login = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  // Save token to localStorage
  setAuthToken(response.token);

  return response;
};

/**
 * Logout the current user
 */
export const logout = (): void => {
  removeAuthToken();
};
