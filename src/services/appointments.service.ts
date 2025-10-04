import { api } from './api';
import { Appointment } from '../store/appointments.store';

// Mock data for development when API is not available
const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    doctorId: 'doc1',
    startAt: new Date().toISOString(),
    endAt: new Date(Date.now() + 3600000).toISOString(),
    status: 'scheduled',
    reason: 'Regular checkup',
    createdBy: 'reception1',
    patient: { firstName: 'John', lastName: 'Doe' },
    doctor: { firstName: 'Dr. Sarah', lastName: 'Wilson' }
  },
  {
    id: '2',
    patientId: '2',
    doctorId: 'doc1',
    startAt: new Date(Date.now() + 86400000).toISOString(),
    endAt: new Date(Date.now() + 86400000 + 3600000).toISOString(),
    status: 'scheduled',
    reason: 'Follow-up consultation',
    createdBy: 'reception1',
    patient: { firstName: 'Jane', lastName: 'Smith' },
    doctor: { firstName: 'Dr. Sarah', lastName: 'Wilson' }
  },
];

export const appointmentsService = {
  async getAll(params?: { doctorId?: string; startDate?: string; endDate?: string }): Promise<Appointment[]> {
    try {
      const response = await api.get('/appointments', { params });
      return response.data;
    } catch (error) {
      console.warn('API not available, using mock data for appointments');
      return mockAppointments;
    }
  },

  async getById(id: string): Promise<Appointment> {
    try {
      const response = await api.get(`/appointments/${id}`);
      return response.data;
    } catch (error) {
      console.warn('API not available, using mock data for appointment');
      const appointment = mockAppointments.find(a => a.id === id);
      if (!appointment) throw new Error('Appointment not found');
      return appointment;
    }
  },

  async create(appointment: Omit<Appointment, 'id'>): Promise<Appointment> {
    try {
      const response = await api.post('/appointments', appointment);
      return response.data;
    } catch (error) {
      console.warn('API not available, simulating appointment creation');
      const newAppointment: Appointment = {
        ...appointment,
        id: Date.now().toString(),
      };
      mockAppointments.push(newAppointment);
      return newAppointment;
    }
  },

  async update(id: string, appointment: Partial<Appointment>): Promise<Appointment> {
    try {
      const response = await api.put(`/appointments/${id}`, appointment);
      return response.data;
    } catch (error) {
      console.warn('API not available, simulating appointment update');
      const existingAppointment = mockAppointments.find(a => a.id === id);
      if (!existingAppointment) throw new Error('Appointment not found');
      const updatedAppointment = { ...existingAppointment, ...appointment };
      const index = mockAppointments.findIndex(a => a.id === id);
      mockAppointments[index] = updatedAppointment;
      return updatedAppointment;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await api.delete(`/appointments/${id}`);
    } catch (error) {
      console.warn('API not available, simulating appointment deletion');
      const index = mockAppointments.findIndex(a => a.id === id);
      if (index > -1) mockAppointments.splice(index, 1);
    }
  }
};