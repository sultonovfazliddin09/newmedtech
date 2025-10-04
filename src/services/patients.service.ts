import { api } from './api';
import { Patient } from '../store/patients.store';

export const patientsService = {
  async getAll(): Promise<Patient[]> {
    const response = await api.get('/patients');
    return response.data;
  },

  async getById(id: string): Promise<Patient> {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  async create(patient: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>): Promise<Patient> {
    const response = await api.post('/patients', patient);
    return response.data;
  },

  async update(id: string, patient: Partial<Patient>): Promise<Patient> {
    const response = await api.put(`/patients/${id}`, patient);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/patients/${id}`);
  }
};
