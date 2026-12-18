import { API_URL } from './config';
import { leerToken } from './sesion';

export type Negocio = {
    id: number;
    nombre: string;
    tipo: string;
    direccion: string;
};

export type PedidoNegocio = {
    id: number;
    codigo_retiro: string;
    estado: string;
    precio_pagado: number;
    retiro_inicio: string;
    retiro_fin: string;
    bolsa: string;
    negocio: string;
    cliente: string;
};

export type Entrega = {
    id: number;
    codigo_retiro: string;
    precio_pagado: number;
    bolsa: string;
};

async function pedirConToken(ruta: string, opciones: RequestInit = {}): Promise<Response> {
    const token = await leerToken();
    if (token === null) {
        throw new Error('Iniciá sesión de nuevo.');
    }

    let respuesta: Response;
    try {
        respuesta = await fetch(API_URL + ruta, {
            ...opciones,
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token,
            },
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
            : 'Algo salió mal. Intentá de nuevo.';
        throw new Error(mensaje);
    }
    return respuesta;
}

export async function obtenerMisNegocios(): Promise<Negocio[]> {
    const respuesta = await pedirConToken('/mi-negocio');
    return respuesta.json();
}

export async function obtenerPedidosDeHoy(): Promise<PedidoNegocio[]> {
    const respuesta = await pedirConToken('/mi-negocio/pedidos-hoy');
    return respuesta.json();
}

export async function entregarPedido(codigo: string): Promise<Entrega> {
    const respuesta = await pedirConToken('/mi-negocio/entregar', {
        method: 'POST',
        body: JSON.stringify({ codigo }),
    });
    return respuesta.json();
}
