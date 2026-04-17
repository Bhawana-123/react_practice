import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import reportsData from '../../data/reports.json';

export interface ReportDocument {
  name: string;
  url: string;
}

export interface Report {
  id: number;
  clientId: number;
  clientName: string;
  status: string;
  date: string;
  assignmentDate: string;
  documents: ReportDocument[];
  notes: string;
}

interface ReportsState {
  reports: Report[];
}

const initialState: ReportsState = {
  reports: reportsData as Report[],
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    updateReportStatus: (state, action: PayloadAction<{ clientId: number; status: string; date?: string }>) => {
      const report = state.reports.find((r) => r.clientId === action.payload.clientId);
      if (report) {
        report.status = action.payload.status;
        if (action.payload.date) {
          report.assignmentDate = action.payload.date;
        }
      }
    },
    addDocumentToReport: (state, action: PayloadAction<{ clientId: number; documents: ReportDocument[] }>) => {
      const report = state.reports.find((r) => r.clientId === action.payload.clientId);
      if (report) {
        report.documents = [...report.documents, ...action.payload.documents];
      }
    },
  },
});

export const { updateReportStatus, addDocumentToReport } = reportsSlice.actions;
export default reportsSlice.reducer;
