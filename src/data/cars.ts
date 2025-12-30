import { Car } from '../types/car';

export const cars: Car[] = [
  {
    id: 1,
    name: 'Ford Mustang',
    model: 'Mach 1',
    year: 1971,
    price: '285 000 PLN',
    image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Legendarny muscle car w perfekcyjnym stanie. Kompletna restauracja z zachowaniem oryginalnych elementów.',
    specs: {
      engine: '5.8L V8',
      power: '310 KM',
      transmission: '4-biegowa manualna',
      mileage: '45 000 km'
    }
  },
  {
    id: 2,
    name: 'Porsche 911',
    model: 'Targa',
    year: 1973,
    price: '420 000 PLN',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Ikoniczny Porsche 911 Targa w rzadkim kolorze. Pełna dokumentacja serwisowa, matching numbers.',
    specs: {
      engine: '2.4L Flat-6',
      power: '190 KM',
      transmission: '5-biegowa manualna',
      mileage: '78 000 km'
    }
  },
  {
    id: 3,
    name: 'Dodge Challenger',
    model: 'R/T',
    year: 1970,
    price: '310 000 PLN',
    image: 'https://images.pexels.com/photos/3849559/pexels-photo-3849559.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Klasyczny American muscle w kultowym pomarańczowym lakierze. Numer dopasowany, certyfikat autentyczności.',
    specs: {
      engine: '7.2L V8 HEMI',
      power: '375 KM',
      transmission: '4-biegowa manualna',
      mileage: '52 000 km'
    }
  }
];
