// Los mismos valores que acepta la API (TipoNegocio en mi_negocio.py)
export const TIPOS = [
    { valor: 'soda', etiqueta: 'Soda' },
    { valor: 'panaderia', etiqueta: 'Panadería' },
    { valor: 'cafeteria', etiqueta: 'Cafetería' },
    { valor: 'restaurante', etiqueta: 'Restaurante' },
    { valor: 'supermercado', etiqueta: 'Súper' },
    { valor: 'otro', etiqueta: 'Otro' },
] as const;

export type TipoNegocio = (typeof TIPOS)[number]['valor'];

// Centro de cada zona. Si el dueño usa su ubicación actual, se guarda el punto exacto.
export const ZONAS = [
    { valor: 'atenas', etiqueta: 'Atenas', latitud: 9.9786, longitud: -84.3797 },
    { valor: 'grecia', etiqueta: 'Grecia', latitud: 10.0726, longitud: -84.3117 },
    { valor: 'alajuela', etiqueta: 'Alajuela', latitud: 10.0163, longitud: -84.2116 },
    { valor: 'heredia', etiqueta: 'Heredia', latitud: 9.9981, longitud: -84.1165 },
    { valor: 'santa-ana', etiqueta: 'Santa Ana', latitud: 9.9325, longitud: -84.1825 },
    { valor: 'escazu', etiqueta: 'Escazú', latitud: 9.9189, longitud: -84.1397 },
    { valor: 'sabana', etiqueta: 'Sabana', latitud: 9.9365, longitud: -84.1036 },
    { valor: 'san-jose', etiqueta: 'San José centro', latitud: 9.9326, longitud: -84.0795 },
    { valor: 'curridabat', etiqueta: 'Curridabat', latitud: 9.9136, longitud: -84.0349 },
    { valor: 'cartago', etiqueta: 'Cartago', latitud: 9.8644, longitud: -83.9194 },
] as const;

export type Zona = (typeof ZONAS)[number]['valor'];

// Si el punto es justo el centro de una zona, devuelve esa zona.
// Si no, devuelve null: es una ubicación exacta.
export function zonaDe(latitud: number, longitud: number): Zona | null {
    const zona = ZONAS.find((z) => z.latitud === latitud && z.longitud === longitud);
    return zona?.valor ?? null;
}
