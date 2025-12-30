import { Phone, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Velvet V8
          </h2>
          <p className="text-gray-400 text-lg">
            Dealer aut klasycznych
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12">
          <a
            href="tel:+48123456789"
            className="flex items-center gap-3 text-lg hover:text-[#D94E1E] transition-colors"
          >
            <Phone size={24} />
            <span>+48 123 456 789</span>
          </a>
          <a
            href="mailto:kontakt@velvetv8.pl"
            className="flex items-center gap-3 text-lg hover:text-[#D94E1E] transition-colors"
          >
            <Mail size={24} />
            <span>kontakt@velvetv8.pl</span>
          </a>
        </div>

        <div className="text-center text-gray-500 text-sm border-t border-gray-800 pt-8">
          <p>&copy; 2024 Velvet V8. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
