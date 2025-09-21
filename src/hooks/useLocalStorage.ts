import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { cargarEstado } from '../store/slices/walletSlice';

export const useLocalStorage = () => {
  const dispatch = useDispatch();
  const state = useSelector((state: RootState) => state.wallet);

  useEffect(() => {
    const savedState = localStorage.getItem('walletfy-state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        // Convert date strings back to Date objects
        if (parsedState.eventos) {
          parsedState.eventos = parsedState.eventos.map((evento: any) => ({
            ...evento,
            fecha: new Date(evento.fecha)
          }));
        }
        dispatch(cargarEstado(parsedState));
      } catch (error) {
        console.error('Error loading state from localStorage:', error);
      }
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem('walletfy-state', JSON.stringify(state));
  }, [state]);
};