import { api } from './api';
import { User } from '../store/auth.store';


export const usersService = {
  async getAll(): Promise<User[]> {
    try {
      const response = await api.get('/users');
      return response.data;
    } catch (error) {
      console.warn('API not available, using mock data for users');
      return mockUsers;
    }
  },

  async create(user: {
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    temporaryPassword: string;
  }): Promise<User> {
    try {
      const response = await api.post('/users', user);
      return response.data;
    } catch (error) {
      console.warn('API not available, simulating user creation');
      const newUser: User = {
        id: Date.now().toString(),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role as any,
        mustChangePassword: true
      };
      mockUsers.push(newUser);
      return newUser;
    }
  },

  async update(id: string, user: Partial<User>): Promise<User> {
    try {
      const response = await api.put(`/users/${id}`, user);
      return response.data;
    } catch (error) {
      console.warn('API not available, simulating user update');
      const existingUser = mockUsers.find(u => u.id === id);
      if (!existingUser) throw new Error('User not found');
      const updatedUser = { ...existingUser, ...user };
      const index = mockUsers.findIndex(u => u.id === id);
      mockUsers[index] = updatedUser;
      return updatedUser;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await api.delete(`/users/${id}`);
    } catch (error) {
      console.warn('API not available, simulating user deletion');
      const index = mockUsers.findIndex(u => u.id === id);
      if (index > -1) mockUsers.splice(index, 1);
    }
  }
};