import { Award, Wrench, Truck } from 'lucide-react';

function Benefits() {
  const benefits = [
    {
      icon: Award,
      title: 'Najwyższa jakość',
      description: 'Każdy pojazd przechodzi rygorystyczną weryfikację autentyczności i stanu technicznego'
    },
    {
      icon: Wrench,
      title: 'Pełen serwis',
      description: 'Oferujemy kompleksową obsługę posprzedażową i konserwację Twojego klasyka'
    },
    {
      icon: Truck,
      title: 'Bezpieczna dostawa',
      description: 'Transport specjalistyczny na terenie całej Europy z pełnym ubezpieczeniem'
    }
  ];

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 text-center mb-20">
          Dlaczego Velvet V8?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#D94E1E] text-white mb-6">
                  <Icon size={40} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
