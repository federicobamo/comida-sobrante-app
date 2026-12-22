// Valores de texto porque Opciones trabaja con textos; se convierten a número al usarlos.
export const DISTANCIAS = [
    { valor: 'todas', etiqueta: 'Cualquiera' },
    { valor: '1', etiqueta: 'Hasta 1 km' },
    { valor: '3', etiqueta: 'Hasta 3 km' },
    { valor: '5', etiqueta: 'Hasta 5 km' },
    { valor: '10', etiqueta: 'Hasta 10 km' },
] as const;

export type Distancia = (typeof DISTANCIAS)[number]['valor'];

export const PRECIOS = [
    { valor: 'todos', etiqueta: 'Cualquiera' },
    { valor: '2000', etiqueta: 'Hasta ₡2 000' },
    { valor: '3000', etiqueta: 'Hasta ₡3 000' },
    { valor: '5000', etiqueta: 'Hasta ₡5 000' },
] as const;

export type Precio = (typeof PRECIOS)[number]['valor'];
