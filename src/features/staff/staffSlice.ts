import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import staffData from '../../data/staff.json';

export interface Staff {
  id: number;
  name: string;
  email: string;
  department: string;
  clientId: number | null;
  status: string;
  assignmentDate: string | null;
}

interface StaffState {
  staff: Staff[];
}

const initialState: StaffState = {
  staff: staffData as Staff[],
};

const staffSlice = createSlice({
  name: 'staff',
  initialState,
  reducers: {
    assignClient: (state, action: PayloadAction<{ staffId: number; clientId: number; clientName: string }>) => {
      const member = state.staff.find((s) => s.id === action.payload.staffId);
      if (member) {
        member.clientId = action.payload.clientId;
        member.status = 'completed';
        member.assignmentDate = new Date().toISOString().split('T')[0];
      }
    },
  },
});

export const { assignClient } = staffSlice.actions;
export default staffSlice.reducer;
