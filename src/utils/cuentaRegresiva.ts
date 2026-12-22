// Minutos desde «ahora» hasta una hora de hoy como '17:30:00'. Negativo si ya pasó.
export function minutosHasta(hora: string, ahora: Date): number {
    const [horas, minutos] = hora.split(':').map(Number);
    return horas * 60 + minutos - (ahora.getHours() * 60 + ahora.getMinutes());
}

export function formatearDuracion(minutos: number): string {
    if (minutos < 60) return minutos + ' min';
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;
    return resto === 0 ? horas + ' h' : horas + ' h ' + resto + ' min';
}
