import { API_URL } from './config';

export type Publicacion = {
    id: number;
    negocio: string;
    direccion: string;
    bolsa: string;
    descripcion: string;
    valor_original: number;
    precio: number;
    cantidad_disponible: number;
    retiro_inicio: string;
    retiro_fin: string;
};

export async function obtenerPublicacionesHoy(): Promise<Publicacion[]> {
    const respuesta = await fetch(API_URL + '/publicaciones/hoy');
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