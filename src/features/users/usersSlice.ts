import { createSlice } from '@reduxjs/toolkit';
import usersData from '../../data/users.json';

export interface User {
  id: number;
  username: string;
  password: string;
  role: 'Admin' | 'Client';
  email: string;
}

interface UsersState {
  users: User[];
}

const initialState: UsersState = {
  users: usersData as User[],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
});

export default usersSlice.reducer;
