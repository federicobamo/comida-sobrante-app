import { API_URL } from './config';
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
