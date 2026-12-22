import { type TipoNegocio } from '../data/opcionesNegocio';
import { type Punto } from '../utils/ubicacion';
import { API_URL } from './config';

export type Publicacion = {
    id: number;
    negocio: string;
    direccion: string;
    tipo: TipoNegocio;
    bolsa: string;
    descripcion: string | null;
    valor_original: number;
    precio: number;
    cantidad_disponible: number;
    retiro_inicio: string;
    retiro_fin: string;
    negocio_id: number;
    distancia_km: number | null;
};

export type Filtros = {
    texto?: string;
    tipo?: TipoNegocio | null;
    precioMax?: number | null;
    punto?: Punto | null;
    radioKm?: number | null;
};

export async function obtenerPublicacionesHoy(filtros: Filtros = {}): Promise<Publicacion[]> {
    const parametros = new URLSearchParams();
    const texto = filtros.texto?.trim() ?? '';
    if (texto.length >= 2) parametros.set('q', texto);
    if (filtros.tipo) parametros.set('tipo', filtros.tipo);
    if (filtros.precioMax) parametros.set('precio_max', String(filtros.precioMax));
    if (filtros.punto) {
        parametros.set('latitud', String(filtros.punto.latitud));
        parametros.set('longitud', String(filtros.punto.longitud));
        if (filtros.radioKm) parametros.set('radio_km', String(filtros.radioKm));
    }

    const consulta = parametros.toString();
    const respuesta = await fetch(API_URL + '/publicaciones/hoy' + (consulta === '' ? '' : '?' + consulta));
    if (!respuesta.ok) {
        throw new Error('La API respondió ' + respuesta.status);
    }
    return respuesta.json();
}

export async function obtenerPublicacion(id: string): Promise<Publicacion> {
    let respuesta: Response;
    try {
        respuesta = await fetch(API_URL + '/publicaciones/' + id);
    } catch {
        throw new Error('No pudimos conectar. Revisá tu conexión.');
    }
    if (respuesta.status === 404) {
        throw new Error('Esta bolsa ya no está publicada.');
    }
    if (!respuesta.ok) {
        throw new Error('La API respondió ' + respuesta.status);
    }
    return respuesta.json();
}
