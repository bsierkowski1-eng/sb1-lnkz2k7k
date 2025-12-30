import { X } from 'lucide-react';
import { Car } from '../types/car';

interface CarModalProps {
  car: Car;
  onClose: () => void;
}

function CarModal({ car, onClose }: CarModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white p-2 transition-colors"
          aria-label="Zamknij"
        >
          <X size={24} />
        </button>

        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={car.image}
            alt={`${car.name} ${car.model}`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8">
          <div className="mb-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              {car.name}
            </h2>
            <p className="text-xl text-gray-600 mb-4">
              {car.model} • {car.year}
            </p>
            <p className="text-3xl font-bold text-[#D94E1E]">{car.price}</p>
          </div>

          <div className="mb-8">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
              Opis
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              {car.description}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
              Specyfikacja
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-l-4 border-[#D94E1E] pl-4">
                <p className="text-gray-600 text-sm mb-1">Silnik</p>
                <p className="text-gray-900 font-bold text-lg">{car.specs.engine}</p>
              </div>
              <div className="border-l-4 border-[#D94E1E] pl-4">
                <p className="text-gray-600 text-sm mb-1">Moc</p>
                <p className="text-gray-900 font-bold text-lg">{car.specs.power}</p>
              </div>
              <div className="border-l-4 border-[#D94E1E] pl-4">
                <p className="text-gray-600 text-sm mb-1">Skrzynia biegów</p>
                <p className="text-gray-900 font-bold text-lg">{car.specs.transmission}</p>
              </div>
              <div className="border-l-4 border-[#D94E1E] pl-4">
                <p className="text-gray-600 text-sm mb-1">Przebieg</p>
                <p className="text-gray-900 font-bold text-lg">{car.specs.mileage}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+48123456789"
              className="flex-1 bg-[#D94E1E] text-white text-center px-8 py-4 text-lg font-medium hover:bg-[#C04418] transition-colors"
            >
              Zadzwoń teraz
            </a>
            <a
              href="mailto:kontakt@velvetv8.pl"
              className="flex-1 bg-gray-900 text-white text-center px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Wyślij zapytanie
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarModal;
