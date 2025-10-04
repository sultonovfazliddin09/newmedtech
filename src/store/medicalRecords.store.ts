import { create } from 'zustand';

export type MedicalRecord = {
  id: string;
  patientId: string;
  authorId: string;
  type: string;
  description: string;
  prescription?: string;
  createdAt: string;
  author?: {
    firstName: string;
    lastName: string;
  };
};

type MedicalRecordsState = {
  records: MedicalRecord[];
  loading: boolean;
  setRecords: (records: MedicalRecord[]) => void;
  addRecord: (record: MedicalRecord) => void;
  updateRecord: (record: MedicalRecord) => void;
  deleteRecord: (id: string) => void;
  setLoading: (loading: boolean) => void;
};

export const useMedicalRecords = create<MedicalRecordsState>((set) => ({
  records: [],
  loading: false,
  setRecords: (records) => set({ records }),
  addRecord: (record) => set((state) => ({ 
    records: [...state.records, record] 
  })),
  updateRecord: (record) => set((state) => ({
    records: state.records.map(r => r.id === record.id ? record : r)
  })),
  deleteRecord: (id) => set((state) => ({
    records: state.records.filter(r => r.id !== id)
  })),
  setLoading: (loading) => set({ loading })
}));