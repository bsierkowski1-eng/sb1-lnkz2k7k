import { useState } from 'react';
import Hero from './components/Hero';
import CarGallery from './components/CarGallery';
import Benefits from './components/Benefits';
import Footer from './components/Footer';
import CarModal from './components/CarModal';
import { Car } from './types/car';

function App() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <Hero />
      <CarGallery onCarClick={setSelectedCar} />
      <Benefits />
      <Footer />
      {selectedCar && (
        <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}
    </div>
  );
}

export default App;
