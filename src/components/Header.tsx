import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-himalayan-blue text-white fixed w-full top-0 z-50 shadow-lg">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold tracking-wide">Portfolio</div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="hover:text-sunset-gold transition-colors duration-300">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="hover:text-sunset-gold transition-colors duration-300">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-sunset-gold transition-colors duration-300">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-sunset-gold transition-colors duration-300">
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-sunset-gold transition-colors duration-300">
              Contact
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block hover:text-sunset-gold transition-colors duration-300">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block hover:text-sunset-gold transition-colors duration-300">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="block hover:text-sunset-gold transition-colors duration-300">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="block hover:text-sunset-gold transition-colors duration-300">
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="block hover:text-sunset-gold transition-colors duration-300">
              Contact
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
