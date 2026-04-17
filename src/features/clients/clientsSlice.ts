import { createSlice } from '@reduxjs/toolkit';
import clientsData from '../../data/clients.json';

export interface Client {
  id: number;
  name: string;
  company: string;
  email: string;
}

interface ClientsState {
  clients: Client[];
}

const initialState: ClientsState = {
  clients: clientsData as Client[],
};

const clientsSlice = createSlice({
  name: 'clients',
  initialState,
  reducers: {},
});

export default clientsSlice.reducer;
