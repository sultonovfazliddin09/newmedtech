import { create } from 'zustand';
import { User } from './auth.store';

type UsersState = {
  users: User[];
  loading: boolean;
  setUsers: (users: User[]) => void;
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  setLoading: (loading: boolean) => void;
};

export const useUsers = create<UsersState>((set) => ({
  users: [],
  loading: false,
  setUsers: (users) => set({ users }),
  addUser: (user) => set((state) => ({ 
    users: [...state.users, user] 
  })),
  updateUser: (user) => set((state) => ({
    users: state.users.map(u => u.id === user.id ? user : u)
  })),
  deleteUser: (id) => set((state) => ({
    users: state.users.filter(u => u.id !== id)
  })),
  setLoading: (loading) => set({ loading })
}));