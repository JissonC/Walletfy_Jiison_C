import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DollarSign } from 'lucide-react';
import { RootState } from '../../store';
import { setBalanceInicial } from '../../store/slices/walletSlice';

const BalanceInicial: React.FC = () => {
  const dispatch = useDispatch();
  const balanceInicial = useSelector((state: RootState) => state.wallet.balanceInicial);
  const tema = useSelector((state: RootState) => state.wallet.tema);
  const [inputValue, setInputValue] = useState(balanceInicial.toString());

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    const numericValue = parseFloat(value) || 0;
    dispatch(setBalanceInicial(numericValue));
  };

  return (
    <div className={`p-6 rounded-xl shadow-md transition-all duration-300 ${
      tema === 'dark' 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-blue-100'
    }`}>
      <div className="flex items-center space-x-3 mb-4">
        <DollarSign className={`h-6 w-6 ${tema === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
        <h2 className="text-xl font-semibold">Balance Inicial</h2>
      </div>
      
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className={`text-lg font-medium ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>$</span>
        </div>
        <input
          type="number"
          step="0.01"
          min="0"
          value={inputValue}
          onChange={handleChange}
          placeholder="0.00"
          className={`w-full pl-8 pr-4 py-3 text-lg rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            tema === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
          }`}
        />
      </div>
      
      <p className={`mt-2 text-sm ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
        Este monto será usado como base para todos los cálculos de balance
      </p>
    </div>
  );
};

export default BalanceInicial;