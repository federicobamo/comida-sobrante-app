export type Diapositiva = {
    id: string;
    titulo: string;
    subtitulo: string;
};

export const diapositivas: Diapositiva[] = [
    {
        id: '1',
        titulo: 'Comida buena, a mitad de precio',
        subtitulo: 'Sodas, panaderías y restaurantes venden lo que les sobra del día en bolsas sorpresa.',
    },
    {
        id: '2',
        titulo: 'Reservá y pagá',
        subtitulo: 'Elegí tu bolsa y pagá con tarjeta o en el local. Te la guardamos.',
    },
    {
        id: '3',
        titulo: 'Retirala antes',
        subtitulo: 'Llegá en la hora de retiro, mostrá tu código y listo. Salvaste comida.',
    },
];