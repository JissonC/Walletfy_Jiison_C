import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ChevronDown, ChevronRight, Calendar, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { MonthBalance } from '../../utils/balanceCalculator';
import { RootState } from '../../store';
import EventoCard from '../eventos/EventoCard';

interface MesCardProps {
  mesBalance: MonthBalance;
}

const MesCard: React.FC<MesCardProps> = ({ mesBalance }) => {
  const tema = useSelector((state: RootState) => state.wallet.tema);
  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  return (
    <div className={`mb-4 rounded-xl shadow-lg transition-all duration-300 ${
      tema === 'dark' 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-blue-100'
    }`}>
      <div
        className="p-6 cursor-pointer"
        onClick={toggleExpanded}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Calendar className={`h-6 w-6 ${tema === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
            <div>
              <h3 className="text-xl font-bold">
                {mesBalance.mes} {mesBalance.año}
              </h3>
              <p className={`text-sm ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {mesBalance.eventos.length} evento{mesBalance.eventos.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          
          {expanded ? (
            <ChevronDown className={`h-5 w-5 ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
          ) : (
            <ChevronRight className={`h-5 w-5 ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg ${tema === 'dark' ? 'bg-gray-700' : 'bg-green-50'}`}>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <span className={`text-sm font-medium ${tema === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Ingresos
              </span>
            </div>
            <p className="text-lg font-bold text-green-500">
              +${mesBalance.totalIngresos.toFixed(2)}
            </p>
          </div>

          <div className={`p-4 rounded-lg ${tema === 'dark' ? 'bg-gray-700' : 'bg-red-50'}`}>
            <div className="flex items-center space-x-2">
              <TrendingDown className="h-5 w-5 text-red-500" />
              <span className={`text-sm font-medium ${tema === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Egresos
              </span>
            </div>
            <p className="text-lg font-bold text-red-500">
              -${mesBalance.totalEgresos.toFixed(2)}
            </p>
          </div>

          <div className={`p-4 rounded-lg ${tema === 'dark' ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-blue-500" />
              <span className={`text-sm font-medium ${tema === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Balance Mes
              </span>
            </div>
            <p className={`text-lg font-bold ${
              mesBalance.balanceMes >= 0 ? 'text-green-500' : 'text-red-500'
            }`}>
              {mesBalance.balanceMes >= 0 ? '+' : ''}${mesBalance.balanceMes.toFixed(2)}
            </p>
          </div>

          <div className={`p-4 rounded-lg ${
            tema === 'dark' ? 'bg-blue-900' : 'bg-blue-100'
          }`}>
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
              <span className={`text-sm font-medium ${
                tema === 'dark' ? 'text-blue-300' : 'text-blue-800'
              }`}>
                Balance Global
              </span>
            </div>
            <p className={`text-lg font-bold ${
              mesBalance.balanceGlobal >= 0 ? 'text-blue-600' : 'text-red-500'
            }`}>
              ${mesBalance.balanceGlobal.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {expanded && (
        <div className={`px-6 pb-6 border-t ${tema === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
          <h4 className="text-lg font-semibold mb-4 mt-4">Eventos del Mes</h4>
          <div className="space-y-3">
            {mesBalance.eventos.map(evento => (
              <EventoCard key={evento.id} evento={evento} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MesCard;