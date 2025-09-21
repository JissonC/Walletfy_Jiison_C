import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { RootState } from '../../store';
import { setBusquedaMes } from '../../store/slices/walletSlice';
import { useDebounce } from '../../hooks/useDebounce';

const BusquedaMes: React.FC = () => {
  const dispatch = useDispatch();
  const busquedaMes = useSelector((state: RootState) => state.wallet.busquedaMes);
  const tema = useSelector((state: RootState) => state.wallet.tema);
  
  const debouncedBusqueda = useDebounce(busquedaMes, 300);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setBusquedaMes(e.target.value));
  };

  return (
    <div className={`p-4 rounded-lg shadow-md transition-all duration-300 ${
      tema === 'dark' 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-blue-100'
    }`}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className={`h-5 w-5 ${tema === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
        </div>
        <input
          type="text"
          value={busquedaMes}
          onChange={handleChange}
          placeholder="Buscar mes (ej: Diciembre 2024, Enero, etc.)"
          className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            tema === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
          }`}
        />
      </div>
    </div>
  );
};

export default BusquedaMes;