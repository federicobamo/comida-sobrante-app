import * as Location from 'expo-location';

export type Punto = {
    latitud: number;
    longitud: number;
};

// Los mismos límites que revisa la API (NegocioNuevo en mi_negocio.py)
export function estaEnCostaRica(punto: Punto): boolean {
    return punto.latitud >= 8 && punto.latitud <= 11.3 && punto.longitud >= -86 && punto.longitud <= -82.5;
}

export async function obtenerUbicacionActual(): Promise<Punto> {
    const permiso = await Location.requestForegroundPermissionsAsync();
    if (!permiso.granted) {
        throw new Error('Sin permiso de ubicación no podemos ubicarte. Elegí una zona de la lista.');
    }

    const posicion = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    const punto = {
        // 6 decimales: unos 10 cm, lo mismo que guarda la base
        latitud: Number(posicion.coords.latitude.toFixed(6)),
        longitud: Number(posicion.coords.longitude.toFixed(6)),
    };

    if (!estaEnCostaRica(punto)) {
        throw new Error('Tu ubicación está fuera de Costa Rica. Elegí una zona de la lista.');
    }
    return punto;
}

// Si la persona ya dio permiso antes, la ubicamos sin preguntar de nuevo.
// Si no, devolvemos null y la app le muestra «Elegí tu zona».
export async function ubicacionSiHayPermiso(): Promise<Punto | null> {
    const permiso = await Location.getForegroundPermissionsAsync();
    if (!permiso.granted) return null;
    try {
        return await obtenerUbicacionActual();
    } catch {
        return null;
    }
}

export function formatearDistancia(km: number): string {
    if (km < 0.1) return 'Aquí cerca';
    if (km < 1) return 'A ' + Math.round(km * 1000) + ' m';
    return 'A ' + km.toFixed(1).replace('.', ',') + ' km';
}
