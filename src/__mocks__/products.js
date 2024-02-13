import { v4 as uuid } from 'uuid';

export const products = [
  {
    id: 1,
    createdAt: '27/03/2019',
    description: 'Este modelo contiene el entrenamiento para reconocer objetos comunes',
    media: '/static/images/products/aidemo.png',
    title: 'Modelo Demo',
  },
  {
    id: 2,
    createdAt: '31/03/2019',
    description: 'Este modelo contiene el entrenamiento para reconocer objetos personalizados, clasificar y contar unidades.',
    media: '/static/images/products/aivision.png',
    title: 'Modelo Visibilidad',
  },
  {
    id: 3,
    createdAt: '03/04/2019',
    description: 'Este modelo contiene el entrenamiento para reconocer objetos en ubicaciones (Góndolas), el resultado podrá ser comparado con un archivo estático',
    media: '/static/images/products/aiesquema.png',
    title: 'Modelo Esquema',
  },

];
