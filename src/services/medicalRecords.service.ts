import { api } from './api';
import { MedicalRecord } from '../store/medicalRecords.store';

const mockRecords: MedicalRecord[] = [
  {
    id: '1',
    patientId: '1',
    authorId: 'doc1',
    type: 'Consultation',
    description: 'Regular health checkup. Patient is in good health.',
    prescription: 'Vitamin D supplements',
    createdAt: new Date().toISOString(),
    author: { firstName: 'Dr. Sarah', lastName: 'Wilson' }
  },
  {
    id: '2',
    patientId: '2',
    authorId: 'doc1',
    type: 'Diagnosis',
    description: 'Blood sugar levels are elevated. Diabetes management required.',
    prescription: 'Metformin 500mg twice daily',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    author: { firstName: 'Dr. Sarah', lastName: 'Wilson' }
  }
];

export const medicalRecordsService = {
  async getByPatientId(patientId: string): Promise<MedicalRecord[]> {
    try {
      const response = await api.get(`/patients/${patientId}/records`);
      return response.data;
    } catch (error) {
      console.warn('API not available, using mock data for medical records');
      return mockRecords.filter(record => record.patientId === patientId);
    }
  },

  async create(patientId: string, record: {
    type: string;
    description: string;
    prescription?: string;
  }): Promise<MedicalRecord> {
    try {
      const response = await api.post(`/patients/${patientId}/records`, record);
      return response.data;
    } catch (error) {
      console.warn('API not available, simulating medical record creation');
      const newRecord: MedicalRecord = {
        ...record,
        id: Date.now().toString(),
        patientId,
        authorId: 'current-user',
        createdAt: new Date().toISOString(),
        author: { firstName: 'Current', lastName: 'User' }
      };
      mockRecords.push(newRecord);
      return newRecord;
    }
  },

  async update(id: string, record: Partial<MedicalRecord>): Promise<MedicalRecord> {
    try {
      const response = await api.put(`/medical-records/${id}`, record);
      return response.data;
    } catch (error) {
      console.warn('API not available, simulating medical record update');
      const existingRecord = mockRecords.find(r => r.id === id);
      if (!existingRecord) throw new Error('Medical record not found');
      const updatedRecord = { ...existingRecord, ...record };
      const index = mockRecords.findIndex(r => r.id === id);
      mockRecords[index] = updatedRecord;
      return updatedRecord;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await api.delete(`/medical-records/${id}`);
    } catch (error) {
      console.warn('API not available, simulating medical record deletion');
      const index = mockRecords.findIndex(r => r.id === id);
      if (index > -1) mockRecords.splice(index, 1);
    }
  }
};