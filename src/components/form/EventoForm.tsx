import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Calendar, DollarSign, FileText, Type, Upload, X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { RootState } from '../../store';
import { agregarEvento, actualizarEvento, setEventoEditando } from '../../store/slices/walletSlice';
import { EventSchema, EventFormData } from '../../types/event';
import { convertToBase64, isValidImageType, isValidImageSize } from '../../utils/imageUtils';

const EventoForm: React.FC = () => {
  const dispatch = useDispatch();
  const { eventoEditando, tema } = useSelector((state: RootState) => state.wallet);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState<EventFormData>({
    nombre: '',
    descripcion: '',
    cantidad: 0,
    fecha: moment().format('YYYY-MM-DD'),
    tipo: 'ingreso',
    adjunto: ''
  });

  useEffect(() => {
    if (eventoEditando) {
      setFormData({
        nombre: eventoEditando.nombre,
        descripcion: eventoEditando.descripcion || '',
        cantidad: eventoEditando.cantidad,
        fecha: moment(eventoEditando.fecha).format('YYYY-MM-DD'),
        tipo: eventoEditando.tipo,
        adjunto: eventoEditando.adjunto || ''
      });
      setImagePreview(eventoEditando.adjunto || null);
    } else {
      setFormData({
        nombre: '',
        descripcion: '',
        cantidad: 0,
        fecha: moment().format('YYYY-MM-DD'),
        tipo: 'ingreso',
        adjunto: ''
      });
      setImagePreview(null);
    }
    setErrors({});
  }, [eventoEditando]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'cantidad' ? parseFloat(value) || 0 : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isValidImageType(file)) {
      setErrors(prev => ({
        ...prev,
        adjunto: 'Solo se permiten imágenes (JPEG, PNG, GIF)'
      }));
      return;
    }

    if (!isValidImageSize(file)) {
      setErrors(prev => ({
        ...prev,
        adjunto: 'La imagen no puede ser mayor a 5MB'
      }));
      return;
    }

    try {
      const base64 = await convertToBase64(file);
      setFormData(prev => ({
        ...prev,
        adjunto: base64
      }));
      setImagePreview(base64);
      setErrors(prev => ({
        ...prev,
        adjunto: ''
      }));
    } catch (error) {
      setErrors(prev => ({
        ...prev,
        adjunto: 'Error al procesar la imagen'
      }));
    }
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({
      ...prev,
      adjunto: ''
    }));
    setImagePreview(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const eventoData = {
        ...formData,
        fecha: new Date(formData.fecha),
        id: eventoEditando?.id || uuidv4()
      };

      const validatedData = EventSchema.parse(eventoData);

      if (eventoEditando) {
        dispatch(actualizarEvento(validatedData));
      } else {
        dispatch(agregarEvento(validatedData));
      }

      // Reset form
      setFormData({
        nombre: '',
        descripcion: '',
        cantidad: 0,
        fecha: moment().format('YYYY-MM-DD'),
        tipo: 'ingreso',
        adjunto: ''
      });
      setImagePreview(null);
      setErrors({});
      dispatch(setEventoEditando(null));

    } catch (error: any) {
      if (error.errors) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => {
          newErrors[err.path[0]] = err.message;
        });
        setErrors(newErrors);
      }
    }
  };

  const handleCancel = () => {
    dispatch(setEventoEditando(null));
    setFormData({
      nombre: '',
      descripcion: '',
      cantidad: 0,
      fecha: moment().format('YYYY-MM-DD'),
      tipo: 'ingreso',
      adjunto: ''
    });
    setImagePreview(null);
    setErrors({});
  };

  return (
    <div className={`p-6 rounded-xl shadow-lg transition-all duration-300 ${
      tema === 'dark' 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-blue-100'
    }`}>
      <div className="flex items-center space-x-3 mb-6">
        <Plus className={`h-6 w-6 ${tema === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
        <h2 className="text-2xl font-bold">
          {eventoEditando ? 'Editar Evento' : 'Crear Nuevo Evento'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nombre */}
          <div>
            <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
              tema === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Type className="h-4 w-4" />
              <span>Nombre *</span>
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              maxLength={20}
              className={`w-full p-3 rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                tema === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
              } ${errors.nombre ? 'border-red-500' : ''}`}
              placeholder="Ej: Compra de comida"
            />
            {errors.nombre && (
              <p className="mt-1 text-sm text-red-500">{errors.nombre}</p>
            )}
            <p className={`mt-1 text-xs ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {formData.nombre.length}/20 caracteres
            </p>
          </div>

          {/* Cantidad */}
          <div>
            <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
              tema === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <DollarSign className="h-4 w-4" />
              <span>Cantidad *</span>
            </label>
            <input
              type="number"
              name="cantidad"
              value={formData.cantidad}
              onChange={handleInputChange}
              step="0.01"
              min="0.01"
              className={`w-full p-3 rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                tema === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
              } ${errors.cantidad ? 'border-red-500' : ''}`}
              placeholder="0.00"
            />
            {errors.cantidad && (
              <p className="mt-1 text-sm text-red-500">{errors.cantidad}</p>
            )}
          </div>

          {/* Fecha */}
          <div>
            <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
              tema === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Calendar className="h-4 w-4" />
              <span>Fecha *</span>
            </label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleInputChange}
              className={`w-full p-3 rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                tema === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-white'
                  : 'bg-gray-50 border-gray-300 text-gray-900'
              } ${errors.fecha ? 'border-red-500' : ''}`}
            />
            {errors.fecha && (
              <p className="mt-1 text-sm text-red-500">{errors.fecha}</p>
            )}
          </div>

          {/* Tipo */}
          <div>
            <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
              tema === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <span>Tipo *</span>
            </label>
            <select
              name="tipo"
              value={formData.tipo}
              onChange={handleInputChange}
              className={`w-full p-3 rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                tema === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-white'
                  : 'bg-gray-50 border-gray-300 text-gray-900'
              } ${errors.tipo ? 'border-red-500' : ''}`}
            >
              <option value="ingreso">Ingreso</option>
              <option value="egreso">Egreso</option>
            </select>
            {errors.tipo && (
              <p className="mt-1 text-sm text-red-500">{errors.tipo}</p>
            )}
          </div>
        </div>

        {/* Descripción */}
        <div>
          <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
            tema === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            <FileText className="h-4 w-4" />
            <span>Descripción</span>
          </label>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleInputChange}
            maxLength={100}
            rows={3}
            className={`w-full p-3 rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none ${
              tema === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
            } ${errors.descripcion ? 'border-red-500' : ''}`}
            placeholder="Descripción opcional del evento"
          />
          {errors.descripcion && (
            <p className="mt-1 text-sm text-red-500">{errors.descripcion}</p>
          )}
          <p className={`mt-1 text-xs ${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {formData.descripcion.length}/100 caracteres
          </p>
        </div>

        {/* Imagen Adjunta */}
        <div>
          <label className={`flex items-center space-x-2 text-sm font-medium mb-2 ${
            tema === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            <Upload className="h-4 w-4" />
            <span>Imagen Adjunta</span>
          </label>
          
          {!imagePreview ? (
            <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              tema === 'dark'
                ? 'border-gray-600 hover:border-gray-500'
                : 'border-gray-300 hover:border-gray-400'
            }`}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="cursor-pointer flex flex-col items-center space-y-2"
              >
                <Upload className={`h-8 w-8 ${tema === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                <p className={`${tema === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Haz clic para subir una imagen
                </p>
                <p className={`text-xs ${tema === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                  PNG, JPG, GIF hasta 5MB
                </p>
              </label>
            </div>
          ) : (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Vista previa"
                className="w-full h-48 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          
          {errors.adjunto && (
            <p className="mt-1 text-sm text-red-500">{errors.adjunto}</p>
          )}
        </div>

        {/* Botones */}
        <div className="flex space-x-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            {eventoEditando ? 'Actualizar Evento' : 'Crear Evento'}
          </button>
          
          {eventoEditando && (
            <button
              type="button"
              onClick={handleCancel}
              className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                tema === 'dark'
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
              }`}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EventoForm;