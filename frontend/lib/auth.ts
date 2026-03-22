import { apiClient } from './apiClient';

export async function loginUser(email: string, password: string) {
  const { data } = await apiClient.post('/auth/login', { email, password });
  localStorage.setItem('accessToken', data.accessToken);
  return data;
}

export async function registerUser(email: string, password: string, name: string) {
  const { data } = await apiClient.post('/auth/register', { email, password, name });
  localStorage.setItem('accessToken', data.accessToken);
  return data;
}

export async function logoutUser() {
  await apiClient.post('/auth/logout');
  localStorage.removeItem('accessToken');
}

export async function getMe() {
  const { data } = await apiClient.get('/auth/me');
  return data.user;
}
