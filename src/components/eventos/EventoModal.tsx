import React from 'react';
import { useSelector } from 'react-redux';
import { X, Calendar, DollarSign, FileText, Image as ImageIcon } from 'lucide-react';
import moment from 'moment';
import { Event } from '../../types/event';
import { RootState } from '../../store';

interface EventoModalProps {
  evento: Event;
  onClose: () => void;
}

const EventoModal: React.FC<EventoModalProps> = ({ evento, onClose }) => {
  const tema = useSelector((state: RootState) => state.wallet.tema);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`max-w-md w-full rounded-xl shadow-xl transition-all duration-300 ${
        tema === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Detalle del Evento</h3>
            <button
              onClick={onClose}
              className={`p-2 rounded-full transition-colors ${
                tema === 'dark'
                  ? 'hover:bg-gray-700 text-gray-400'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-lg">{evento.nombre}</h4>
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                evento.tipo === 'ingreso'
                  ? tema === 'dark' ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'
                  : tema === 'dark' ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-800'
              }`}>
                {evento.tipo}
              </div>
            </div>

            {evento.descripcion && (
              <div className="flex items-start space-x-2">
                <FileText className={`h-5 w-5 mt-0.5 ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
                <div>
                  <p className={`text-sm font-medium ${tema === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Descripción
                  </p>
                  <p className={`${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {evento.descripcion}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2">
              <DollarSign className={`h-5 w-5 ${
                evento.tipo === 'ingreso' ? 'text-green-500' : 'text-red-500'
              }`} />
              <div>
                <p className={`text-sm font-medium ${tema === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Cantidad
                </p>
                <p className={`text-xl font-bold ${
                  evento.tipo === 'ingreso' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {evento.tipo === 'ingreso' ? '+' : '-'}${evento.cantidad.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className={`h-5 w-5 ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
              <div>
                <p className={`text-sm font-medium ${tema === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Fecha
                </p>
                <p className={`${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {moment(evento.fecha).format('DD/MM/YYYY')}
                </p>
              </div>
            </div>

            {evento.adjunto && (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <ImageIcon className={`h-5 w-5 ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
                  <p className={`text-sm font-medium ${tema === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Imagen adjunta
                  </p>
                </div>
                <div className="rounded-lg overflow-hidden">
                  <img
                    src={evento.adjunto}
                    alt="Adjunto del evento"
                    className="w-full h-auto max-h-64 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                tema === 'dark'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventoModal;