import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { calcularBalancesPorMes } from '../../utils/balanceCalculator';
import { useDebounce } from '../../hooks/useDebounce';
import MesCard from './MesCard';
import BusquedaMes from './BusquedaMes';

const FlujoBalance: React.FC = () => {
  const { eventos, balanceInicial, busquedaMes, tema } = useSelector((state: RootState) => state.wallet);
  const debouncedBusqueda = useDebounce(busquedaMes, 300);

  const balancesPorMes = useMemo(() => {
    const balances = calcularBalancesPorMes(eventos, balanceInicial);
    
    if (!debouncedBusqueda.trim()) {
      return balances;
    }
    
    const searchTerm = debouncedBusqueda.toLowerCase();
    return balances.filter(balance => {
      const mesCompleto = `${balance.mes} ${balance.año}`.toLowerCase();
      const soloMes = balance.mes.toLowerCase();
      const soloAño = balance.año.toString();
      
      return mesCompleto.includes(searchTerm) || 
             soloMes.includes(searchTerm) || 
             soloAño.includes(searchTerm);
    });
  }, [eventos, balanceInicial, debouncedBusqueda]);

  return (
    <div className="space-y-6">
      <div className={`p-6 rounded-xl shadow-lg ${
        tema === 'dark' 
          ? 'bg-gray-800 border border-gray-700' 
          : 'bg-white border border-blue-100'
      }`}>
        <h2 className="text-2xl font-bold mb-4">Flujo de Balance</h2>
        
        <BusquedaMes />
        
        {debouncedBusqueda && (
          <p className={`mt-2 text-sm ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Mostrando resultados para: "{debouncedBusqueda}"
          </p>
        )}
      </div>

      {balancesPorMes.length === 0 ? (
        <div className={`text-center py-12 rounded-xl ${
          tema === 'dark' 
            ? 'bg-gray-800 border border-gray-700 text-gray-400' 
            : 'bg-white border border-blue-100 text-gray-600'
        }`}>
          {eventos.length === 0 ? (
            <>
              <p className="text-lg font-medium">No hay eventos registrados</p>
              <p className="mt-2">Crea tu primer evento para comenzar a ver el flujo de tu balance</p>
            </>
          ) : (
            <>
              <p className="text-lg font-medium">No se encontraron resultados</p>
              <p className="mt-2">Intenta con otros términos de búsqueda</p>
            </>
          )}
        </div>
      ) : (
        <div>
          {balancesPorMes.map((balance, index) => (
            <MesCard key={`${balance.mes}-${balance.año}`} mesBalance={balance} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FlujoBalance;