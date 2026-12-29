import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/cypisek.jpg';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="flex items-center gap-3">
            <img src={logo} alt="" className="h-16 w-16 object-contain" />
            <span className="text-lg lg:text-2xl font-bold text-green-700 whitespace-nowrap">ŻŁOBEK CYPISEK</span>
          </h1>
          <nav className="hidden md:flex gap-4 lg:gap-6">
            <button onClick={() => scrollToSection('o-nas')} className="text-gray-700 hover:text-green-600 transition-colors">
              O nas
            </button>
            <button onClick={() => scrollToSection('lokalizacja')} className="text-gray-700 hover:text-green-600 transition-colors">
              Lokalizacja
            </button>
            <button onClick={() => scrollToSection('kontakt')} className="text-gray-700 hover:text-green-600 transition-colors">
              Kontakt
            </button>
            <button onClick={() => scrollToSection('do-pobrania')} className="text-gray-700 hover:text-green-600 transition-colors">
              Do pobrania
            </button>
            <button onClick={() => scrollToSection('formularz')} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              Zapisz dziecko
            </button>
          </nav>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg px-4 py-4 flex flex-col gap-2"
        >
          <button onClick={() => scrollToSection('o-nas')} className="text-left py-3 text-gray-700 hover:text-green-600 transition-colors">
            O nas
          </button>
          <button onClick={() => scrollToSection('lokalizacja')} className="text-left py-3 text-gray-700 hover:text-green-600 transition-colors">
            Lokalizacja
          </button>
          <button onClick={() => scrollToSection('kontakt')} className="text-left py-3 text-gray-700 hover:text-green-600 transition-colors">
            Kontakt
          </button>
          <button onClick={() => scrollToSection('do-pobrania')} className="text-left py-3 text-gray-700 hover:text-green-600 transition-colors">
            Do pobrania
          </button>
          <button onClick={() => scrollToSection('formularz')} className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors">
            Zapisz dziecko
          </button>
        </nav>
      )}
    </header>
  );
}