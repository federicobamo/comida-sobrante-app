import type { TipoNegocio } from '../data/opcionesNegocio';
import { API_URL } from './config';
import { leerToken } from './sesion';

export type Negocio = {
    id: number;
    nombre: string;
    tipo: string;
    direccion: string;
    calificacion: number | null;
    calificaciones: number;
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

export async function pedirConToken(ruta: string, opciones: RequestInit = {}): Promise<Response> {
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

export type NegocioNuevo = {
    nombre: string;
    tipo: TipoNegocio;
    direccion: string;
    latitud: number;
    longitud: number;
    telefono: string | null;
};

export async function crearNegocio(datos: NegocioNuevo): Promise<Negocio> {
    const respuesta = await pedirConToken('/mi-negocio', {
        method: 'POST',
        body: JSON.stringify(datos),
    });
    return respuesta.json();
}

export type NegocioCompleto = NegocioNuevo & {
    id: number;
};

export async function obtenerNegocio(negocioId: number): Promise<NegocioCompleto> {
    const respuesta = await pedirConToken('/mi-negocio/negocios/' + negocioId);
    return respuesta.json();
}

export async function editarNegocio(negocioId: number, datos: NegocioNuevo): Promise<NegocioCompleto> {
    const respuesta = await pedirConToken('/mi-negocio/negocios/' + negocioId, {
        method: 'PUT',
        body: JSON.stringify(datos),
    });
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

export type BolsaNegocio = {
    id: number;
    nombre: string;
    descripcion: string | null;
    precio: number;
    valor_original: number;
    negocio_id: number;
    negocio: string;
    publicacion_id: number | null;
    cantidad_total: number | null;
    cantidad_disponible: number | null;
    retiro_inicio: string | null;
    retiro_fin: string | null;
    activa: boolean;
};

export type NuevaPublicacion = {
    bolsa_id: number;
    cantidad: number;
    retiro_inicio: string;
    retiro_fin: string;
};

export async function obtenerMisBolsas(): Promise<BolsaNegocio[]> {
    const respuesta = await pedirConToken('/mi-negocio/bolsas');
    return respuesta.json();
}

export async function publicarBolsa(datos: NuevaPublicacion): Promise<void> {
    await pedirConToken('/mi-negocio/publicar', {
        method: 'POST',
        body: JSON.stringify(datos),
    });
}

export type DatosBolsa = {
    nombre: string;
    descripcion: string | null;
    valor_original: number;
    precio: number;
};

export async function crearBolsa(negocioId: number, datos: DatosBolsa): Promise<void> {
    await pedirConToken('/mi-negocio/bolsas', {
        method: 'POST',
        body: JSON.stringify({ ...datos, negocio_id: negocioId }),
    });
}

export async function editarBolsa(bolsaId: number, datos: DatosBolsa): Promise<void> {
    await pedirConToken('/mi-negocio/bolsas/' + bolsaId, {
        method: 'PUT',
        body: JSON.stringify(datos),
    });
}

export type NuevaOferta = DatosBolsa & {
    negocio_id: number;
    cantidad: number;
    retiro_inicio: string;
    retiro_fin: string;
};

export async function crearOferta(datos: NuevaOferta): Promise<void> {
    await pedirConToken('/mi-negocio/ofertas', {
        method: 'POST',
        body: JSON.stringify(datos),
    });
}

export async function cambiarVisibilidad(bolsaId: number, activa: boolean): Promise<void> {
    await pedirConToken('/mi-negocio/bolsas/' + bolsaId, {
        method: 'PATCH',
        body: JSON.stringify({ activa }),
    });
}

export type CambiosPublicacion = {
    cantidad: number;
    retiro_inicio: string;
    retiro_fin: string;
};

export async function editarPublicacion(publicacionId: number, cambios: CambiosPublicacion): Promise<void> {
    await pedirConToken('/mi-negocio/publicaciones/' + publicacionId, {
        method: 'PATCH',
        body: JSON.stringify(cambios),
    });
}

export type DiaResumen = {
    fecha: string;
    entregadas: number;
    ingresos: number;
    ahorro: number;
    no_retiradas: number;
};

export type Resumen = {
    dias: number;
    hoy: {
        reservadas: number;
        entregadas: number;
        por_entregar: number;
    };
    totales: {
        entregadas: number;
        ingresos: number;
        ahorro: number;
        no_retiradas: number;
    };
    por_dia: DiaResumen[];
};

export async function obtenerResumen(dias: number): Promise<Resumen> {
    const respuesta = await pedirConToken('/mi-negocio/resumen?dias=' + dias);
    return respuesta.json();
}
