import Person1Img from './images/person1-img.jpg';
import Person2Img from './images/person2-img.jpg';
import Person3Img from './images/person3-img.jpg';
import Person4Img from './images/person4-img.jpg';

const reviews = [
    {
        id: 1,
        description: 'El mejor chancho a la caja china que he probado en mi vida. La piel estaba perfectamente crocante y la carne súper jugosa. ¡Totalmente recomendado!',
        img: [Person1Img],
        name: 'Carlos Mendoza',
        initialMotion: '-300px'
    },
    {
        id: 2,
        description: 'Vine por el pollo al cilindro y no me decepcionó. El sabor ahumado es increíble. Un lugar que definitivamente vale la pena visitar.',
        img: [Person2Img],
        name: 'Ana García',
        initialMotion: '350px'
    },
    {
        id: 3,
        description: 'Las salchipapas de este lugar son de otro nivel. Probé la SalchiGozar y me encantó la combinación de sabores. Volveré por más.',
        img: [Person3Img],
        name: 'Luis Torres',
        initialMotion: '-300px'
    },
    {
        id: 4,
        description: 'El ambiente es genial y la atención es excelente. Pedimos el costillar BBQ y fue una delicia. ¡A GOZAR se ha convertido en mi restaurante favorito!',
        img: [Person4Img],
        name: 'Sofía Ramirez',
        initialMotion: '350px'
    }
];

export default reviews;