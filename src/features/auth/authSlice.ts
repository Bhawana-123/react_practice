import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  role: 'Admin' | 'Client' | null;
  username: string | null;
}

const loadAuthState = (): AuthState => {
  try {
    const stored = sessionStorage.getItem('authState');
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return { isAuthenticated: false, role: null, username: null };
};

const initialState: AuthState = loadAuthState();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ username: string; role: 'Admin' | 'Client' }>) => {
      state.isAuthenticated = true;
      state.role = action.payload.role;
      state.username = action.payload.username;
      sessionStorage.setItem('authState', JSON.stringify(state));
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.role = null;
      state.username = null;
      sessionStorage.removeItem('authState');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
