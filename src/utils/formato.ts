export function formatearColones(monto: number): string {
    const entero = Math.round(monto).toString();
    return '₡' + entero.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatearHora(hora: string): string {
    const [h, m] = hora.split(':');
    const horas = Number(h);
    const sufijo = horas < 12 ? 'a.m.' : 'p.m.';
    const horas12 = horas % 12 === 0 ? 12 : horas % 12;
    return horas12 + ':' + m + ' ' + sufijo;
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul',
    'ago', 'sep', 'oct', 'nov', 'dic'];
export function formatearFecha(fecha: string): string {
    const [, mes, dia] = fecha.split('-');
    return Number(dia) + ' ' + MESES[Number(mes) - 1];

}




