import { z } from 'zod';

export const EventSchema = z.object({
  id: z.string().min(1, 'ID es requerido'),
  nombre: z.string()
    .min(1, 'Nombre es requerido')
    .max(20, 'Nombre no puede exceder 20 caracteres'),
  descripcion: z.string()
    .max(100, 'Descripción no puede exceder 100 caracteres')
    .optional(),
  cantidad: z.number()
    .positive('La cantidad debe ser un número positivo')
    .min(0.01, 'La cantidad debe ser mayor a 0'),
  fecha: z.date({
    required_error: 'Fecha es requerida',
    invalid_type_error: 'Fecha debe ser válida'
  }),
  tipo: z.enum(['ingreso', 'egreso'], {
    required_error: 'Tipo es requerido',
    invalid_type_error: 'Tipo debe ser ingreso o egreso'
  }),
  adjunto: z.string().optional()
});

export type Event = z.infer<typeof EventSchema>;

export type EventFormData = Omit<Event, 'id' | 'fecha'> & {
  fecha: string;
};