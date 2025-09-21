import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, Trash2, TrendingUp, TrendingDown, Eye } from 'lucide-react';
import moment from 'moment';
import { Tooltip } from 'react-tooltip';
import { Event } from '../../types/event';
import { RootState } from '../../store';
import { setEventoEditando, eliminarEvento } from '../../store/slices/walletSlice';
import EventoModal from './EventoModal';

interface EventoCardProps {
  evento: Event;
}

const EventoCard: React.FC<EventoCardProps> = ({ evento }) => {
  const dispatch = useDispatch();
  const tema = useSelector((state: RootState) => state.wallet.tema);
  const [showModal, setShowModal] = useState(false);

  const handleEditar = () => {
    dispatch(setEventoEditando(evento));
  };

  const handleEliminar = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      dispatch(eliminarEvento(evento.id));
    }
  };

  const handleVerDetalle = () => {
    setShowModal(true);
  };

  const esIngreso = evento.tipo === 'ingreso';

  return (
    <>
      <div className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md ${
        tema === 'dark'
          ? 'bg-gray-700 border-gray-600 hover:bg-gray-600'
          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
      }`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              {esIngreso ? (
                <TrendingUp className="h-5 w-5 text-green-500" />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-500" />
              )}
              <h4 className="font-semibold">{evento.nombre}</h4>
              {evento.descripcion && (
                <button
                  data-tooltip-id={`tooltip-${evento.id}`}
                  data-tooltip-content={evento.descripcion}
                  className={`text-xs px-2 py-1 rounded-full ${
                    tema === 'dark' ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  ?
                </button>
              )}
            </div>
            
            <div className="flex items-center justify-between mb-2">
              <span className={`text-lg font-bold ${
                esIngreso ? 'text-green-500' : 'text-red-500'
              }`}>
                {esIngreso ? '+' : '-'}${evento.cantidad.toFixed(2)}
              </span>
              <span className={`text-sm ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {moment(evento.fecha).format('DD/MM/YYYY')}
              </span>
            </div>
            
            <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
              esIngreso
                ? tema === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                : tema === 'dark' ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-800'
            }`}>
              {evento.tipo}
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={handleVerDetalle}
              className={`p-2 rounded-full transition-colors ${
                tema === 'dark'
                  ? 'hover:bg-blue-600 text-blue-400'
                  : 'hover:bg-blue-100 text-blue-600'
              }`}
              title="Ver detalle"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              onClick={handleEditar}
              className={`p-2 rounded-full transition-colors ${
                tema === 'dark'
                  ? 'hover:bg-yellow-600 text-yellow-400'
                  : 'hover:bg-yellow-100 text-yellow-600'
              }`}
              title="Editar evento"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={handleEliminar}
              className={`p-2 rounded-full transition-colors ${
                tema === 'dark'
                  ? 'hover:bg-red-600 text-red-400'
                  : 'hover:bg-red-100 text-red-600'
              }`}
              title="Eliminar evento"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        {evento.descripcion && (
          <Tooltip 
            id={`tooltip-${evento.id}`}
            className={`max-w-xs ${tema === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'}`}
          />
        )}
      </div>

      {showModal && (
        <EventoModal
          evento={evento}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default EventoCard;