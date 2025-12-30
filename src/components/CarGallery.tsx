import { cars } from '../data/cars';
import { Car } from '../types/car';

interface CarGalleryProps {
  onCarClick: (car: Car) => void;
}

function CarGallery({ onCarClick }: CarGalleryProps) {
  return (
    <section id="oferta" className="py-24 px-4 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 text-center mb-4">
          Nasza oferta
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Starannie wyselekcjonowane pojazdy o potwierdzonej autentyczności
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              onClick={() => onCarClick(car)}
              className="bg-white shadow-lg overflow-hidden cursor-pointer transition-transform hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={car.image}
                  alt={`${car.name} ${car.model}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-3xl font-bold text-gray-900 mb-2">
                  {car.name}
                </h3>
                <p className="text-lg text-gray-600 mb-4">
                  {car.model} • {car.year}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-[#D94E1E]">
                    {car.price}
                  </span>
                  <span className="text-gray-600 hover:text-[#D94E1E] transition-colors">
                    Zobacz więcej →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CarGallery;
