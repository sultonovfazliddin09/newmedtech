import { create } from 'zustand';

export type Appointment = {
  id: string;
  patientId: string;
  doctorId: string;
  startAt: string;
  endAt: string;
  status: 'scheduled' | 'completed' | 'canceled';
  reason: string;
  createdBy: string;
  patient?: {
    firstName: string;
    lastName: string;
  };
  doctor?: {
    firstName: string;
    lastName: string;
  };
};

type AppointmentsState = {
  appointments: Appointment[];
  loading: boolean;
  selectedAppointment: Appointment | null;
  setAppointments: (appointments: Appointment[]) => void;
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (appointment: Appointment) => void;
  deleteAppointment: (id: string) => void;
  setSelectedAppointment: (appointment: Appointment | null) => void;
  setLoading: (loading: boolean) => void;
};

export const useAppointments = create<AppointmentsState>((set) => ({
  appointments: [],
  loading: false,
  selectedAppointment: null,
  setAppointments: (appointments) => set({ appointments }),
  addAppointment: (appointment) => set((state) => ({ 
    appointments: [...state.appointments, appointment] 
  })),
  updateAppointment: (appointment) => set((state) => ({
    appointments: state.appointments.map(a => a.id === appointment.id ? appointment : a)
  })),
  deleteAppointment: (id) => set((state) => ({
    appointments: state.appointments.filter(a => a.id !== id)
  })),
  setSelectedAppointment: (appointment) => set({ selectedAppointment: appointment }),
  setLoading: (loading) => set({ loading })
}));