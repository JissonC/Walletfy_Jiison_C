import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Event } from '../../types/event';
import moment from 'moment';

interface WalletState {
  balanceInicial: number;
  eventos: Event[];
  eventoEditando: Event | null;
  tema: 'light' | 'dark';
  busquedaMes: string;
}

const initialState: WalletState = {
  balanceInicial: 0,
  eventos: [],
  eventoEditando: null,
  tema: 'light',
  busquedaMes: ''
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setBalanceInicial: (state, action: PayloadAction<number>) => {
      state.balanceInicial = action.payload;
    },
    agregarEvento: (state, action: PayloadAction<Event>) => {
      state.eventos.push(action.payload);
      state.eventos.sort((a, b) => moment(b.fecha).valueOf() - moment(a.fecha).valueOf());
    },
    actualizarEvento: (state, action: PayloadAction<Event>) => {
      const index = state.eventos.findIndex(e => e.id === action.payload.id);
      if (index !== -1) {
        state.eventos[index] = action.payload;
        state.eventos.sort((a, b) => moment(b.fecha).valueOf() - moment(a.fecha).valueOf());
      }
    },
    eliminarEvento: (state, action: PayloadAction<string>) => {
      state.eventos = state.eventos.filter(e => e.id !== action.payload);
    },
    setEventoEditando: (state, action: PayloadAction<Event | null>) => {
      state.eventoEditando = action.payload;
    },
    alternarTema: (state) => {
      state.tema = state.tema === 'light' ? 'dark' : 'light';
    },
    setBusquedaMes: (state, action: PayloadAction<string>) => {
      state.busquedaMes = action.payload;
    },
    cargarEstado: (state, action: PayloadAction<Partial<WalletState>>) => {
      return { ...state, ...action.payload };
    }
  }
});

export const {
  setBalanceInicial,
  agregarEvento,
  actualizarEvento,
  eliminarEvento,
  setEventoEditando,
  alternarTema,
  setBusquedaMes,
  cargarEstado
} = walletSlice.actions;

export default walletSlice.reducer;