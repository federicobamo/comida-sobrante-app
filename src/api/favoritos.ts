import { pedirConToken } from './negocio';

export type OfertaFavorita = {
    id: number;
    bolsa: string;
    precio: number;
    valor_original: number;
    cantidad_disponible: number;
    retiro_inicio: string;
    retiro_fin: string;
};

export type NegocioFavorito = {
    id: number;
    nombre: string;
    tipo: string;
    direccion: string;
    ofertas: OfertaFavorita[];
};

type EstadoFavorito = {
    negocio_id: number;
    favorito: boolean;
};

export async function obtenerFavoritos(): Promise<NegocioFavorito[]> {
    const respuesta = await pedirConToken('/favoritos');
    return respuesta.json();
}

// Los ids de los negocios que guardaste: una sola llamada para todo Descubrir
export async function obtenerIdsFavoritos(): Promise<number[]> {
    const respuesta = await pedirConToken('/favoritos/ids');
    return respuesta.json();
}

export async function esFavorito(negocioId: number): Promise<boolean> {
    const respuesta = await pedirConToken('/favoritos/' + negocioId);
    const datos: EstadoFavorito = await respuesta.json();
    return datos.favorito;
}

export async function cambiarFavorito(negocioId: number, favorito: boolean): Promise<void> {
    await pedirConToken('/favoritos/' + negocioId, {
        method: favorito ? 'PUT' : 'DELETE',
    });
}
