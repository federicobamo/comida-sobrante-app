import { API_URL } from './config';
import { pedirConToken } from './negocio';
import { leerToken } from './sesion';

export type Reserva = {
    id: number;
    codigo_retiro: string;
    negocio: string;
    direccion: string;
    bolsa: string;
    precio: number;
    valor_original: number;
    retiro_inicio: string;
    retiro_fin: string;
};

export async function reservar(publicacionId: number): Promise<Reserva> {
    const token = await leerToken();
    if (token === null) {
        throw new Error('Iniciá sesión para reservar.');
    }

    let respuesta: Response;
    try {
        respuesta = await fetch(API_URL + '/reservas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token,
            },
            body: JSON.stringify({ publicacion_id: publicacionId }),
        });
    } catch {
        throw new Error('No pudimos conectar. Revisá tu conexión.');
    }

    const datos = await respuesta.json().catch(() => ({}));
    if (respuesta.status === 401) {
        throw new Error('Tu sesión venció. Iniciá sesión de nuevo.');
    }
    if (!respuesta.ok) {
        const mensaje = typeof datos.detail === 'string'
            ? datos.detail
            : 'No pudimos reservar. Intentá de nuevo.';
        throw new Error(mensaje);
    }
    return datos;
}

export type ReservaMia = {
    id: number;
    codigo_retiro: string;
    estado: string;
    precio_pagado: number;
    fecha: string;
    es_hoy: boolean;
    retiro_inicio: string;
    retiro_fin: string;
    se_puede_cancelar: boolean;
    vencida: boolean;
    calificada: boolean;
    bolsa: string;
    negocio: string;
    direccion: string;
};

export async function obtenerMisReservas(): Promise<ReservaMia[]> {
    const token = await leerToken();
    if (token === null) {
        throw new Error('Iniciá sesión para ver tus pedidos.');
    }

    let respuesta: Response;
    try {
        respuesta = await fetch(API_URL + '/reservas/mias', {
            headers: { Authorization: 'Bearer ' + token },
        });
    } catch {
        throw new Error('No pudimos conectar. Revisá tu conexión.');
    }

    if (respuesta.status === 401) {
        throw new Error('Tu sesión venció. Iniciá sesión de nuevo.');
    }
    if (!respuesta.ok) {
        throw new Error('No pudimos cargar tus pedidos.');
    }
    return respuesta.json();
}

export async function cancelarReserva(reservaId: number): Promise<void> {
    const token = await leerToken();
    if (token === null) {
        throw new Error('Iniciá sesión de nuevo.');
    }

    let respuesta: Response;
    try {
        respuesta = await fetch(API_URL + '/reservas/' + reservaId + '/cancelar', {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + token },
        });
    } catch {
        throw new Error('No pudimos conectar. Revisá tu conexión.');
    }

    if (respuesta.status === 401) {
        throw new Error('Tu sesión venció. Iniciá sesión de nuevo.');
    }
    if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => ({}));
        const mensaje = typeof datos.detail === 'string'
            ? datos.detail
            : 'No pudimos cancelar. Intentá de nuevo.';
        throw new Error(mensaje);
    }
}

export type MotivoReporte = 'no_entregada' | 'mal_estado' | 'incompleta' | 'otro';

export type ReservaDetalle = {
    id: number;
    codigo_retiro: string;
    estado: string;
    precio_pagado: number;
    valor_original: number;
    bolsa: string;
    descripcion: string | null;
    fecha: string;
    es_hoy: boolean;
    retiro_inicio: string;
    retiro_fin: string;
    se_puede_cancelar: boolean;
    vencida: boolean;
    negocio: string;
    direccion: string;
    telefono: string | null;
    estrellas: number | null;
    comentario: string | null;
    reporte_motivo: MotivoReporte | null;
};

// Las funciones nuevas usan pedirConToken (Día 20): token, errores y mensajes en un solo lugar
export async function obtenerReserva(reservaId: number): Promise<ReservaDetalle> {
    const respuesta = await pedirConToken('/reservas/' + reservaId);
    return respuesta.json();
}

export async function calificarReserva(reservaId: number, estrellas: number, comentario: string): Promise<void> {
    await pedirConToken('/reservas/' + reservaId + '/calificacion', {
        method: 'POST',
        body: JSON.stringify({ estrellas, comentario: comentario.trim() === '' ? null : comentario }),
    });
}

export async function reportarReserva(reservaId: number, motivo: MotivoReporte, detalle: string): Promise<void> {
    await pedirConToken('/reservas/' + reservaId + '/reporte', {
        method: 'POST',
        body: JSON.stringify({ motivo, detalle: detalle.trim() === '' ? null : detalle }),
    });
}

export async function contarPedidosActivos(): Promise<number> {
    const respuesta = await pedirConToken('/reservas/activas');
    const datos: { cantidad: number } = await respuesta.json();
    return datos.cantidad;
}
