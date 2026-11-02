
export type Diapositivas = {
  id: string;
  titulo: string;
  subtitulo: string;
};

export const diapositivas: Diapositivas[] = [
    {
      id: '1',
      titulo: 'Comida buena, \na mitad\nde precio',
      subtitulo:
        'TEXTO 1 OPCIONAL: Sodas, panaderías y restaurantes venden lo que les sobra del día en bolsas sorpres '
    },

    {
      id: '2',
      titulo: 'Comida buena, \na mitad\nde precio',
      subtitulo:
            'TEXTO 2 OPCIONAL: Sodas, panaderías y restaurantes venden lo que les sobra del día en bolsas sorpres '
    },

    {
        id: '3',
        titulo: 'Retire con\ntu código',
        subtitulo:
            'TEXTO 3 OPCIONAL: Llegá en la hora de retiro, mostrá tu código y llevate tu bolsa sorpresa'
    }
];
