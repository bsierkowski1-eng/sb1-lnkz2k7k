export interface Car {
  id: number;
  name: string;
  model: string;
  year: number;
  price: string;
  image: string;
  description: string;
  specs: {
    engine: string;
    power: string;
    transmission: string;
    mileage: string;
  };
}
