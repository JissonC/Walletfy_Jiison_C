import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Moon, Sun, Wallet } from 'lucide-react';
import { RootState } from '../../store';
import { alternarTema } from '../../store/slices/walletSlice';

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const tema = useSelector((state: RootState) => state.wallet.tema);

  const handleToggleTema = () => {
    dispatch(alternarTema());
  };

  return (
    <header className={`mb-8 p-6 rounded-2xl shadow-lg transition-all duration-300 ${
      tema === 'dark' 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-blue-100'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-full ${
            tema === 'dark' ? 'bg-blue-600' : 'bg-blue-500'
          }`}>
            <Wallet className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Walletfy
            </h1>
            <p className={`text-sm ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Gestión de Finanzas Personales
            </p>
          </div>
        </div>
        
        <button
          onClick={handleToggleTema}
          className={`p-3 rounded-full transition-all duration-300 ${
            tema === 'dark'
              ? 'bg-yellow-500 text-yellow-900 hover:bg-yellow-400'
              : 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
          }`}
          title="Cambiar tema"
        >
          {tema === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
      
      <div className="mt-4 text-center">
        <p className={`text-sm ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Desarrollado por <span className="font-semibold text-blue-600">Jisson Casalombo</span>
        </p>
      </div>
    </header>
  );
};

export default Header;