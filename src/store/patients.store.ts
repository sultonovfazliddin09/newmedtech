import { create } from 'zustand';

export type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  gender: 'male' | 'female' | 'other';
  phone: string;
  email?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

type PatientsState = {
  patients: Patient[];
  loading: boolean;
  selectedPatient: Patient | null;
  setPatients: (patients: Patient[]) => void;
  addPatient: (patient: Patient) => void;
  updatePatient: (patient: Patient) => void;
  deletePatient: (id: string) => void;
  setSelectedPatient: (patient: Patient | null) => void;
  setLoading: (loading: boolean) => void;
};

export const usePatients = create<PatientsState>((set) => ({
  patients: [],
  loading: false,
  selectedPatient: null,
  setPatients: (patients) => set({ patients }),
  addPatient: (patient) => set((state) => ({ 
    patients: [...state.patients, patient] 
  })),
  updatePatient: (patient) => set((state) => ({
    patients: state.patients.map(p => p.id === patient.id ? patient : p)
  })),
  deletePatient: (id) => set((state) => ({
    patients: state.patients.filter(p => p.id !== id)
  })),
  setSelectedPatient: (patient) => set({ selectedPatient: patient }),
  setLoading: (loading) => set({ loading })
}));