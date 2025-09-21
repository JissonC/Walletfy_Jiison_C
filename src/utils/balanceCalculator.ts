import { Event } from '../types/event';
import moment from 'moment';

export interface MonthBalance {
  mes: string;
  año: number;
  totalIngresos: number;
  totalEgresos: number;
  balanceMes: number;
  balanceGlobal: number;
  eventos: Event[];
}

export const calcularBalancesPorMes = (eventos: Event[], balanceInicial: number): MonthBalance[] => {
  const eventosPorMes = new Map<string, Event[]>();
  
  eventos.forEach(evento => {
    const fecha = moment(evento.fecha);
    const key = `${fecha.format('MMMM')} ${fecha.year()}`;
    
    if (!eventosPorMes.has(key)) {
      eventosPorMes.set(key, []);
    }
    eventosPorMes.get(key)!.push(evento);
  });

  const mesesOrdenados = Array.from(eventosPorMes.keys()).sort((a, b) => {
    const [mesA, añoA] = a.split(' ');
    const [mesB, añoB] = b.split(' ');
    const fechaA = moment(`${mesA} ${añoA}`, 'MMMM YYYY');
    const fechaB = moment(`${mesB} ${añoB}`, 'MMMM YYYY');
    return fechaA.valueOf() - fechaB.valueOf();
  });

  let balanceAcumulado = balanceInicial;
  
  return mesesOrdenados.map(key => {
    const eventosDelMes = eventosPorMes.get(key)!;
    const [mes, año] = key.split(' ');
    
    const totalIngresos = eventosDelMes
      .filter(e => e.tipo === 'ingreso')
      .reduce((sum, e) => sum + e.cantidad, 0);
      
    const totalEgresos = eventosDelMes
      .filter(e => e.tipo === 'egreso')
      .reduce((sum, e) => sum + e.cantidad, 0);
      
    const balanceMes = totalIngresos - totalEgresos;
    balanceAcumulado += balanceMes;
    
    return {
      mes,
      año: parseInt(año),
      totalIngresos,
      totalEgresos,
      balanceMes,
      balanceGlobal: balanceAcumulado,
      eventos: eventosDelMes.sort((a, b) => moment(b.fecha).valueOf() - moment(a.fecha).valueOf())
    };
  });
};