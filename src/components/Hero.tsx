function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Classic car interior"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/50 to-[#FDFBF7]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="font-serif text-7xl md:text-8xl font-bold text-gray-900 mb-6 tracking-tight">
          Inwestuj w historię
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-8 font-light">
          Velvet V8 - kolekcja najrzadszych klasycznych samochodów
        </p>
        <a
          href="#oferta"
          className="inline-block bg-[#D94E1E] text-white px-10 py-4 text-lg font-medium hover:bg-[#C04418] transition-colors"
        >
          Zobacz kolekcję
        </a>
      </div>
    </section>
  );
}

export default Hero;
