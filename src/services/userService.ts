import { api } from './api';
import type { User, UserFormData } from '../schemas/userSchema';

const USERS_ENDPOINT = '/users';

export const userService = {
  /**
   * Get all users
   */
  async getAllUsers(): Promise<User[]> {
    const response = await api.get<User[]>(USERS_ENDPOINT);
    return response.data;
  },

  /**
   * Get a single user by ID
   */
  async getUserById(id: string): Promise<User> {
    const response = await api.get<User>(`${USERS_ENDPOINT}/${id}`);
    return response.data;
  },

  /**
   * Create a new user
   */
  async createUser(userData: UserFormData): Promise<User> {
    const response = await api.post<User>(USERS_ENDPOINT, userData);
    return response.data;
  },

  /**
   * Update an existing user
   */
  async updateUser(id: string, userData: UserFormData): Promise<User> {
    const response = await api.put<User>(`${USERS_ENDPOINT}/${id}`, userData);
    return response.data;
  },

  /**
   * Delete a user
   */
  async deleteUser(id: string): Promise<void> {
    await api.delete(`${USERS_ENDPOINT}/${id}`);
  },
};
